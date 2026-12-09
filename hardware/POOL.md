# Shared pool / 共享存储池

One ingress, two logical destination queues, equal total physical frame slots. Fixed partition assigns half to each destination; shared assigns any free slot. Oldest eligible frame wins; per-destination FIFO order holds. Admission uses pre-slot free capacity (no same-slot reuse). / 单入口双逻辑队列、相同总物理帧槽。固定分区各占一半，共享模式使用任意空槽。最早可发送帧优先，保持同目的顺序；槽释放后下一拍才重用。

This is an abstract atomic-frame scheduler, not byte-clock RTL, no claim of hardware resource equivalence or timing. Shared allocation may monopolize capacity and starve admission of another destination. Reservation and admission policies need separate evaluation. / 抽象帧调度，不是字节时钟RTL，不声称硬件资源或时序等价。共享分配可能垄断缓存，需要验证保留与准入策略。

Run node labs/pool.test.cjs. / 运行独立参考模型测试。

## Reserved sharing / 保底共享
`pool(capacity, 'reserved', reserve)` permits admission to destination d only when pre-edge free slots exceed max(0, reserve - occupancy[1-d]). Addresses remain shared; no eviction or same-slot reuse. Each queue retains its unused minimum entitlement, including when the other queue is stalled. / 准入要求空闲槽数大于另一队列尚未使用的保底额度；地址动态共享，不驱逐旧帧，不同拍重用。保底是缓存准入保障，不保证永久阻塞下的服务或上游队首绕行。reserve=0 equals full sharing; reserve=capacity/2 gives partition-equivalent admission, not identical physical addresses. / 两端参数分别对应完全共享及固定分区准入语义，而非物理地址等价。
