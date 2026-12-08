module arbiter2 #(parameter FRAME_MODE=0)(input wire clk,reset,input wire [1:0] in_valid,input wire [7:0] data0,data1,input wire out_ready,output reg [1:0] in_ready,output reg out_valid,output reg [7:0] out_data,output reg selected,input wire [1:0] in_last,output wire out_last);
 reg turn,locked,held;
 assign out_last=out_valid&&in_last[selected];
 always @* begin
 selected=locked?held:(in_valid[turn]?turn:~turn);
 out_valid=in_valid[selected];
 out_data=out_valid?(selected?data1:data0):8'd0;
 in_ready=2'b00;
 if(out_valid&&out_ready)in_ready[selected]=1'b1;
 end
 always @(posedge clk)begin
 if(reset)begin turn<=0;locked<=0;held<=0;end
 else if(out_valid&&out_ready&&(!FRAME_MODE||out_last))begin turn<=~selected;locked<=0;end
 else if(out_valid)begin locked<=1;held<=selected;end
 end
endmodule
