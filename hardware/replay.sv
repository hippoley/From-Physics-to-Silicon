module replay;
 logic clk=0,reset=1,valid=0;
 logic signed [15:0] sample=0;
 wire out_valid,armed,event_out;
 wire [31:0] index;
 wire signed [17:0] sum;
 detector dut(.*);
 always #5 clk=~clk;
 integer fd,v,rc;reg [31:0] last_index;reg signed [17:0] last_sum;reg last_armed;
 initial begin
   @(negedge clk);reset=0;
   fd=$fopen("samples.txt","r");if(fd==0)$fatal(1,"missing samples");
   while(!$feof(fd))begin
     rc=$fscanf(fd,"%d",v);
     if(rc==1)begin
       if(v< -32768||v>32767)$fatal(1,"range");
       sample=v;valid=1;
       @(negedge clk);
       if(!out_valid)$fatal(1,"missing output");
       $display("%0d %0d %0d %0d",index,$signed(sum),armed,event_out);
       last_index=index;last_sum=sum;last_armed=armed;valid=0;
       @(negedge clk);
       if(out_valid||event_out||index!==last_index||sum!==last_sum||armed!==last_armed)$fatal(1,"stall");
     end else if(!$feof(fd))$fatal(1,"invalid input");
   end
   $fclose(fd);$finish;
 end
endmodule
