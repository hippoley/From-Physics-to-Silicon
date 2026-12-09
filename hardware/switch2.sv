module switch2 #(parameter integer MAX_BYTES=4,GAP_LIMIT=3)(
 input wire clk,reset,input wire [1:0] in_valid,in_last,restart,out_ready,
 input wire [7:0] data0,data1,
 output wire [1:0] in_ready,out_valid,out_last,
 output wire [7:0] out0,out1,
 output wire [1:0] dest,selected,
 output wire [3:0] guard_state,
 output wire [63:0] dropped
);
 localparam CW=$clog2(MAX_BYTES+1);
 wire [1:0] gv,gl,gr;
 wire [7:0] gd[0:1];
 wire [1:0] st[0:1],ar[0:1];
 wire [CW-1:0] count[0:1];
 reg [1:0] route;
 assign dest=route;
 assign guard_state={st[1],st[0]};
 assign gr=ar[0]|ar[1];
 genvar i;
 generate for(i=0;i<2;i=i+1)begin:g
 wire [7:0] din=i==0?data0:data1;
 frame_guard #(.MAX_BYTES(MAX_BYTES),.GAP_LIMIT(GAP_LIMIT)) guard(
 .clk(clk),.reset(reset),.in_valid(in_valid[i]),.in_last(in_last[i]),.out_ready(gr[i]),.restart(restart[i]),.in_data(din),
 .in_ready(in_ready[i]),.out_valid(gv[i]),.out_last(gl[i]),.out_data(gd[i]),.state(st[i]),.reason(),.count(count[i]),.idle(),.dropped(dropped[32*i+:32]));
 always @(posedge clk)begin
 if(reset)route[i]<=0;
 else if(st[i]==0&&count[i]==0&&in_valid[i]&&in_ready[i])route[i]<=din[0];
 end
 end endgenerate
 generate for(i=0;i<2;i=i+1)begin:o
 wire [1:0] req={gv[1]&&(route[1]==i),gv[0]&&(route[0]==i)};
 wire [7:0] dout;
 arbiter2 #(.FRAME_MODE(1)) arb(.clk(clk),.reset(reset),.in_valid(req),.data0(gd[0]),.data1(gd[1]),.out_ready(out_ready[i]),.in_ready(ar[i]),.out_valid(out_valid[i]),.out_data(dout),.selected(selected[i]),.in_last(gl),.out_last(out_last[i]));
 if(i==0)assign out0=dout;else assign out1=dout;
 end endgenerate
endmodule
