# Signal Hunter — 跨平台数字检测契约 / Cross-platform detector contract v1

One invention, three implementations: browser reference, ESP32 firmware, FPGA RTL. / 同一发明，三种实现：浏览器参考、ESP32 固件、FPGA RTL。

## Interface / 接口
- Input: signed 16-bit integer millivolts (−32768…32767), nominal 1 kHz; one accepted sample per tick. / 输入：有符号16位毫伏整数，标称1 kHz。
- Window: fixed 4 samples, zero-filled at reset, output sum in signed 18 bits. / 四点窗口，复位清零，18位有符号和。
- Trigger when sum >= 1480 (370 mV mean); rearm only when sum < 880 (220 mV mean). No division or rounding in decision path. / 触发和值≥1480，回落至<880才重新就绪，不进行除法或舍入。
- Reset clears history, index and event, armed=true. / 复位清空历史、索引、事件，重新就绪。
- Each accepted sample produces one output record (index, sum, armed-after, event). Stalls must preserve state; index counts accepted samples, not clock cycles. / 每个有效采样产生一条记录；停顿保持状态，索引不是时钟周期。
- This fixed-point variant has zero-filled startup and is not identical to the floating-point browser detector's partial-window startup. / 此定点版本启动行为不同于原浮点模型的部分窗口平均。

## Evidence ladder / 证据阶梯
1. Integer reference and frozen vectors, including reset, threshold equality, negative inputs and extreme signed values.
2. Portable C implementation, checked on host; ESP-IDF target integration and actual board capture separately.
3. Synthesizable RTL, simulator comparison, synthesis and board capture separately.
4. Physical ADC calibration, sampling jitter, saturation, energy and latency measurement. No real-world performance claim from synthetic replay.

The nominal sampling period is not proof of MCU scheduling or FPGA timing closure. / 标称采样周期并非实机调度或时序收敛证明。
