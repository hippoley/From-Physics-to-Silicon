module fifo_replay;
 parameter DEPTH=4;
 parameter ELASTIC=0;
 reg clk=0,reset=1,in_valid=0,out_ready=0;
 reg [7:0] in_data=0;
 wire in_ready,out_valid;
 wire [7:0] out_data;
 wire [$clog2(DEPTH+1)-1:0] count;
 fifo #(.DEPTH(DEPTH),.ELASTIC(ELASTIC)) dut(.*);
 always #5 clk=~clk;
 integer fd,rc,iv,od,byte_in;
 initial begin
  @(negedge clk);reset=0;
  fd=$fopen("fifo-input.txt","r");if(!fd)$fatal(1,"missing input");
  while(!$feof(fd))begin
   rc=$fscanf(fd,"%d %d %d\n",iv,od,byte_in);
   if(rc==3)begin
    in_valid=iv;out_ready=od;in_data=byte_in;
    #1;
    $write("%0d %0d %0d %0d ",in_ready,out_valid,out_data,count);
    @(negedge clk);
    $display("%0d",count);
   end else if(!$feof(fd))$fatal(1,"invalid input");
  end
  $fclose(fd);$finish;
 end
endmodule
