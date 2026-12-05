module fifo_chain #(parameter integer DEPTH=1, parameter integer ELASTIC=1, parameter integer MIDDLE_ELASTIC=ELASTIC)(
 input wire clk,reset,in_valid,out_ready,input wire [7:0] in_data,
 output wire in_ready,out_valid,output wire [7:0] out_data
);
 wire [3:0] ready,valid;
 wire [7:0] data[0:3];
 assign valid[0]=in_valid;assign data[0]=in_data;assign in_ready=ready[0];
 assign ready[3]=out_ready;assign out_valid=valid[3];assign out_data=data[3];
 genvar i;
 generate for(i=0;i<3;i=i+1)begin:g
 fifo #(.DEPTH(DEPTH),.ELASTIC(i==1?MIDDLE_ELASTIC:ELASTIC)) stage(
 .clk(clk),.reset(reset),.in_valid(valid[i]),.in_data(data[i]),.in_ready(ready[i]),.out_ready(ready[i+1]),.out_valid(valid[i+1]),.out_data(data[i+1]),.count());
 end endgenerate
endmodule
