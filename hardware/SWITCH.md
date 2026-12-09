# Minimal 2×2 frame switch / 最小双端口帧交换
Two existing frame guards and two existing frame arbiters are composed. The low bit of the first accepted byte selects output 0 or 1, and the entire frame including its header is forwarded. The route is latched during collection and never changes during emission. / 复用两个帧保护器与两个帧级仲裁器，首字节最低位选择出口，首字节也原样转发。收集时锁存路由，输出时不改变。
Independent outputs can transfer simultaneously; competing frames at one output are serialized. Quarantine is local to an ingress. Each ingress holds one frame; head-of-line blocking is expected. / 独立出口可并行传输，同出口整帧串行仲裁，入口隔离独立。每入口只存一帧，存在队首阻塞。
No MAC learning, CRC, physical Ethernet, timing closure or liveness under permanent sink stalls is claimed. / 尚无MAC学习、CRC、物理以太网、时序收敛或永久阻塞下的活性保证。
Run node labs/switch2.test.cjs and node hardware/switch-compare.cjs (Icarus Verilog). Random replay includes intentionally invalid traffic; directed tests cover valid routing and fault isolation. / 随机回放含故障激励，定向测试覆盖合法路由与隔离。
