# Frame admission guard / 帧准入保护

Store-and-forward, single bounded buffer. No byte becomes visible until LAST commits the entire frame. / 单个有界存储转发缓存，只有LAST提交完整帧才允许输出。
Exact maximum length with LAST is valid; reaching maximum without LAST drops the entire prefix and drains until LAST. A source gap while collecting or draining triggers quarantine; downstream stalls during emission never trigger a source timeout. / 最大长度且有LAST合法；达到上限却无LAST则丢弃前缀并排空至LAST。采集或排空期间源端空隙超时则隔离；输出阻塞不触发源端超时。
Recovery requires coordinated source restart acknowledgment, not fabricated LAST. Infinite malformed input without gaps remains in drain; external ingress isolation is needed. No CRC, Ethernet MAC or physical timing is claimed. / 恢复需要源端确认新边界，不伪造LAST。连续无LAST异常流仍处于排空，需要外部隔离。尚无CRC、以太网MAC或物理时序。
Run node labs/frame-guard.test.cjs.

## RTL / 硬件实现
`frame-guard.sv` uses indexed memory, an output read pointer, bounded occupancy and gap counters. `guard-compare.cjs` compares pre-edge output and post-edge state, occupancy, timeout, drop count and reason across four parameter configurations. RTL ignores restart outside quarantine; JS rejects that invalid request. Drop counter is 32-bit modulo in RTL; JS is unbounded for practical test lengths. / RTL使用索引存储和读指针，逐拍比较输出及状态；非法恢复请求在RTL忽略、JS拒绝。硬件丢弃计数为32位回绕。尚未证明综合或物理时序。
