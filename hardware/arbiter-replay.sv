module arbiter_replay;
 reg clk=0,reset=1,out_ready=0;
 reg [1:0] in_valid=0;reg [7:0] data0=0,data1=0;
 wire [1:0] in_ready;wire out_valid,selected;wire [7:0] out_data;
 wire out_last;wire [1:0] in_last=2'b11;
 arbiter2 dut(.*);always #5 clk=~clk;
 integer fd,rc,v0,v1,d0,d1,ready;
 initial begin
 @(negedge clk);reset=0;fd=$fopen("arbiter-input.txt","r");if(!fd)$fatal(1,"missing input");
 while(!$feof(fd))begin
 rc=$fscanf(fd,"%d %d %d %d %d\n",v0,v1,d0,d1,ready);
 if(rc==5)begin in_valid={v1[0],v0[0]};data0=d0;data1=d1;out_ready=ready;#1;$display("%0d %0d %0d %0d",in_ready,out_valid,out_data,out_valid?selected:0);@(negedge clk);end
 else if(!$feof(fd))$fatal(1,"bad input");
 end
 $fclose(fd);$finish;
 end
endmodule
