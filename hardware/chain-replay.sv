module chain_replay;
 parameter DEPTH=1,ELASTIC=1,MIDDLE_ELASTIC=ELASTIC;
 reg clk=0,reset=1,in_valid=0,out_ready=0;
 reg [7:0] in_data=0;
 wire in_ready,out_valid;wire [7:0] out_data;
 fifo_chain #(.DEPTH(DEPTH),.ELASTIC(ELASTIC),.MIDDLE_ELASTIC(MIDDLE_ELASTIC)) dut(.*);
 always #5 clk=~clk;
 integer fd,rc,iv,od,b;
 initial begin
 @(negedge clk);reset=0;fd=$fopen("chain-input.txt","r");if(!fd)$fatal(1,"missing input");
 while(!$feof(fd))begin
 rc=$fscanf(fd,"%d %d %d\n",iv,od,b);
 if(rc==3)begin in_valid=iv;out_ready=od;in_data=b;#1;$display("%0d %0d %0d",in_ready,out_valid,out_data);@(negedge clk);end
 else if(!$feof(fd))$fatal(1,"bad stimulus");
 end
 $fclose(fd);$finish;
 end
endmodule
