# Shared pool / 共享存储池

One ingress, two logical destination queues, equal total physical frame slots. Fixed partition assigns half to each destination; shared assigns any free slot. Oldest eligible frame wins; per-destination FIFO order holds. Admission uses pre-slot free capacity (no same-slot reuse). / 单入口双逻辑队列、相同总物理帧槽。固定分区各占一半，共享模式使用任意空槽。最早可发送帧优先，保持同目的顺序；槽释放后下一拍才重用。

This is an abstract atomic-frame scheduler, not byte-clock RTL, no claim of hardware resource equivalence or timing. Shared allocation may monopolize capacity and starve admission of another destination. Reservation and admission policies need separate evaluation. / 抽象帧调度，不是字节时钟RTL，不声称硬件资源或时序等价。共享分配可能垄断缓存，需要验证保留与准入策略。

Run node labs/pool.test.cjs. / 运行独立参考模型测试。
