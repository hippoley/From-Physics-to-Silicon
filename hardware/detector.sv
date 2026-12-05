module detector(input logic clk,reset,valid,input logic signed [15:0] sample,
 output logic out_valid,output logic [31:0] index,output logic signed [17:0] sum,
 output logic armed,event_out);
 logic signed [15:0] ring[0:3];
 logic [1:0] head;
 logic [31:0] next_index;
 logic signed [18:0] next_sum;
 always_comb begin
   next_sum=$signed({sum[17],sum})+$signed({{3{sample[15]}},sample})-$signed({{3{ring[head][15]}},ring[head]});
 end
 always_ff @(posedge clk) begin
   if(reset)begin
      ring[0]<=0;ring[1]<=0;ring[2]<=0;ring[3]<=0;head<=0;next_index<=0;index<=0;sum<=0;armed<=1;event_out<=0;out_valid<=0;
   end else begin
      out_valid<=valid;event_out<=0;
      if(valid)begin
        ring[head]<=sample;head<=head+2'd1;sum<=next_sum[17:0];index<=next_index;next_index<=next_index+32'd1;
        if(armed && next_sum>=19'sd1480)begin armed<=0;event_out<=1;end
        else if(!armed && next_sum<19'sd880)armed<=1;
      end
   end
 end
endmodule
