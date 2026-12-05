module fifo #(parameter integer DEPTH=4, parameter integer ELASTIC=0, parameter integer PTR_W=(DEPTH<=1?1:$clog2(DEPTH)), parameter integer COUNT_W=$clog2(DEPTH+1))(
 input wire clk,reset,in_valid,out_ready,
 input wire [7:0] in_data,
 output wire in_ready,out_valid,
 output wire [7:0] out_data,
 output reg [COUNT_W-1:0] count
);
 reg [7:0] mem[0:DEPTH-1];
 reg [PTR_W-1:0] rd,wr;
 assign in_ready=(count<DEPTH)||(ELASTIC!=0&&out_ready&&out_valid);
 assign out_valid=count!=0;
 assign out_data=out_valid?mem[rd]:8'd0;
 wire push=in_valid&&in_ready,pop=out_ready&&out_valid;
 always @(posedge clk) begin
  if(reset)begin rd<=0;wr<=0;count<=0;end
  else begin
   if(push)begin mem[wr]<=in_data;wr<=wr==DEPTH-1?0:wr+1'b1;end
   if(pop)rd<=rd==DEPTH-1?0:rd+1'b1;
   case({push,pop})
    2'b10:count<=count+1'b1;
    2'b01:count<=count-1'b1;
    default:count<=count;
   endcase
  end
 end
endmodule
