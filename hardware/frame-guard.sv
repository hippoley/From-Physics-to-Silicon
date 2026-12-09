module frame_guard #(parameter integer MAX_BYTES=4, GAP_LIMIT=3,
 parameter integer CW=$clog2(MAX_BYTES+1), IW=$clog2(GAP_LIMIT+1), AW=(MAX_BYTES<=1?1:$clog2(MAX_BYTES)))(
 input wire clk,reset,in_valid,in_last,out_ready,restart,
 input wire [7:0] in_data,
 output wire in_ready,out_valid,out_last,
 output wire [7:0] out_data,
 output reg [1:0] state,reason,
 output reg [CW-1:0] count,
 output reg [IW-1:0] idle,
 output reg [31:0] dropped
);
 localparam COLLECT=2'd0,EMIT=2'd1,DRAIN=2'd2,QUARANTINE=2'd3;
 reg [7:0] mem[0:MAX_BYTES-1];
 reg [AW-1:0] rd;
 assign in_ready=state==COLLECT||state==DRAIN;
 assign out_valid=state==EMIT;
 assign out_data=out_valid?mem[rd]:8'd0;
 assign out_last=out_valid&&count==1;
 always @(posedge clk) begin
 if(reset)begin state<=COLLECT;reason<=0;count<=0;idle<=0;dropped<=0;rd<=0;end
 else case(state)
 COLLECT:begin
 if(in_valid)begin
 idle<=0;
 if(in_last)begin mem[count]<=in_data;count<=count+1'b1;rd<=0;state<=EMIT;end
 else if(count==MAX_BYTES-1)begin count<=0;dropped<=dropped+1'b1;reason<=1;state<=DRAIN;end
 else begin mem[count]<=in_data;count<=count+1'b1;end
 end else if(count!=0)begin
 if(idle==GAP_LIMIT-1)begin count<=0;idle<=0;dropped<=dropped+1'b1;reason<=2;state<=QUARANTINE;end
 else idle<=idle+1'b1;
 end
 end
 EMIT:if(out_ready)begin count<=count-1'b1;if(count==1)begin rd<=0;state<=COLLECT;end else rd<=rd+1'b1;end
 DRAIN:if(in_valid)begin idle<=0;if(in_last)state<=COLLECT;end
 else if(idle==GAP_LIMIT-1)begin idle<=0;state<=QUARANTINE;end else idle<=idle+1'b1;
 QUARANTINE:if(restart)begin state<=COLLECT;idle<=0;end
 endcase
 end
endmodule
