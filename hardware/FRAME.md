# Frame arbitration / 帧级仲裁

The byte arbiter is reused with FRAME_MODE=1 (JavaScript arbiter(true)). LAST marks the final byte. Ownership is acquired when a valid source is presented and remains locked through source gaps and sink stalls. Release and rotate priority only on a successful LAST transfer. / 复用字节仲裁器，LAST标记末字节。有效请求获得帧所有权，源端空隙和下游阻塞均不释放；末字节握手成功才轮换。

A source must keep VALID, DATA and LAST stable while stalled. Missing LAST can block the other source indefinitely; frame-level fairness assumes finite frames and eventual downstream readiness. Reset discards ownership and requires both endpoints to restart framing. / 阻塞时源端须保持有效、数据和末尾标志稳定。缺失LAST可能永久阻塞；公平性依赖有限帧长和下游最终就绪。复位丢弃所有权，两端须重新建立帧边界。

This is a generic byte-stream framing contract, not an Ethernet MAC. / 这是通用字节流帧契约，不是以太网MAC。

Run `node hardware/frame-compare.cjs` with Icarus Verilog. / 使用Icarus Verilog运行一致性实验。
