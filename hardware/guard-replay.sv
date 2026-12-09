module guard_replay;
 parameter MAX_BYTES=4,GAP_LIMIT=3;
 reg clk=0,reset=1,in_valid=0,in_last=0,out_ready=0,restart=0;
 reg [7:0] in_data=0;
 wire in_ready,out_valid,out_last;wire [7:0] out_data;
 wire [1:0] state,reason;wire [$clog2(MAX_BYTES+1)-1:0] count;
 wire [$clog2(GAP_LIMIT+1)-1:0] idle;wire [31:0] dropped;
 frame_guard #(.MAX_BYTES(MAX_BYTES),.GAP_LIMIT(GAP_LIMIT)) dut(.*);
 always #5 clk=~clk;
 integer fd,rc,v,d,l,r,x,z;
 initial begin
 @(negedge clk);reset=0;fd=$fopen("guard-input.txt","r");if(!fd)$fatal(1,"missing input");
 while(!$feof(fd))begin
 rc=$fscanf(fd,"%d %d %d %d %d %d\n",v,d,l,r,x,z);
 if(rc==6)begin
 in_valid=v;in_data=d;in_last=l;out_ready=r;restart=x;reset=z;
 #1;$write("%0d %0d %0d %0d ",in_ready,out_valid,out_data,out_last);
 @(negedge clk);$display("%0d %0d %0d %0d %0d",state,count,idle,dropped,reason);
 end else if(!$feof(fd))$fatal(1,"bad stimulus");
 end
 $fclose(fd);$finish;
 end
endmodule
