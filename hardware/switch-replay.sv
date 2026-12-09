module switch_replay;
 reg clk=0,reset=1;
 reg [1:0] in_valid=0,in_last=0,restart=0,out_ready=0;
 reg [7:0] data0=0,data1=0;
 wire [1:0] in_ready,out_valid,out_last,dest,selected;wire [7:0] out0,out1;wire [3:0] guard_state;wire [63:0] dropped;
 switch2 dut(.*);always #5 clk=~clk;
 integer fd,rc,v,l,x,r,d0,d1;
 initial begin
 @(negedge clk);reset=0;fd=$fopen("switch-input.txt","r");if(!fd)$fatal(1,"missing input");
 while(!$feof(fd))begin
 rc=$fscanf(fd,"%d %d %d %d %d %d\n",v,l,x,r,d0,d1);
 if(rc==6)begin in_valid=v;in_last=l;restart=x;out_ready=r;data0=d0;data1=d1;#1;
 $write("%0d %0d %0d %0d %0d %0d ",in_ready,out_valid,out_last,out0,out1,selected&out_valid);
 @(negedge clk);$display("%0d %0d %0d %0d",dest,guard_state,dropped[31:0],dropped[63:32]);
 end else if(!$feof(fd))$fatal(1,"bad stimulus");
 end
 $fclose(fd);$finish;
 end
endmodule
