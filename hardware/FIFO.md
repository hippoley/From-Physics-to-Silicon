# Synchronous FIFO / 同步 FIFO

8-bit, single-clock, non-fall-through queue. Supported experiment depths: 1, 2, 3, 4, 8, 16.
8位单时钟非直通队列，实验容量为1、2、3、4、8、16。

Transfers are evaluated before the rising edge. Input accepted when IN_VALID and IN_READY; output transferred when OUT_VALID and OUT_READY. A full queue rejects input even if a pop occurs on that edge. An empty queue does not bypass incoming data.
传输依据上升沿前状态判断。满时同拍读出也不接收输入，空时不直通。

When OUT_VALID is false, OUT_DATA is not meaningful (RTL drives zero; JS uses null). Reset clears occupancy and pointers, not physical memory bits.
输出无效时数据无意义（RTL为0，JS为null）。复位清空占用和指针，不清除物理存储位。

Run: node hardware/fifo-compare.cjs (requires Node and Icarus Verilog). The comparison checks ready, valid, visible data and occupancy at both sides of the clock edge. Random inputs are stimuli, not a claim of protocol-compliant source traffic. A blocked producer must hold valid and payload until accepted.
比较检查时钟沿前后的有效、就绪、输出及占用。随机激励不代表合规生产者；被阻塞的发送方必须保持有效和数据直至接收。

No asynchronous clock crossing, physical network interface or timing closure is claimed.
不涉及跨时钟域、物理网络接口或时序收敛。

## Elastic mode / 弹性模式
ELASTIC=1 permits input when full if an output transfers on that edge; no empty bypass. The producer must hold pending data during stalls. The combinational ready path can affect timing closure. / 满时若同拍读出则允许写入，空时仍不直通。发送端在阻塞时保持数据；组合反压路径可能影响时序。
