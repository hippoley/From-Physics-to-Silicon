# 01 · 能量的控制权 / Who controls the energy?

> 一块芯片的电源标称 1 V，为什么增加几个计算单元同时工作，就可能让它算错？为什么换一根更粗的线、加电容、调整开关时序，解决的是不同问题？

> Why can a chip with a nominal 1 V supply compute incorrectly when several additional compute units turn on together? Why do a thicker wire, a capacitor and a change in switching schedule solve different problems?

本章以一条假设的 1 V 供电网络为主线。数字均为教学案例，不是某款真实 CPU 的规格。目标是掌握供电故障定位、设计预算和控制权的来源，而非记忆电学名词。

This chapter follows a hypothetical 1 V power delivery network. All numbers are teaching examples, not specifications of a real CPU. The aim is to locate power faults, establish design budgets and understand where control comes from, rather than memorize electrical terminology.

## 01 从一个失败的设计开始 / Begin with a failed design

需求：芯片休眠时消耗 0.1 A，进入计算时消耗 1 A；最低可接受电压暂定 0.95 V。电源输出 1 V，供电路径总电阻 80 mΩ。

Requirements: the chip draws 0.1 A while idle and 1 A while computing; its provisional minimum acceptable voltage is 0.95 V. The source supplies 1 V through a total path resistance of 80 mΩ.

先不计算，预测三种方案：A 换成电流能力更强但输出电压仍是 1 V 的电源；B 把路径电阻降为 20 mΩ；C 加一个电容。

Before calculating, predict three alternatives: A, a supply rated for more current but still delivering 1 V; B, reduce path resistance to 20 mΩ; C, add a capacitor.

电压预算只有 50 mV。稳态电流 1 A 时，允许路径总电阻至多 50 mΩ。80 mΩ 路径的稳态电压是 0.92 V，已经违反约束。更大的额定电流并不自动消除路径压降；电容不能永久修复直流压降；降低电阻才直接解决这个案例的稳态问题。

The voltage budget is only 50 mV. At 1 A steady state, the maximum total path resistance is 50 mΩ. An 80 mΩ path gives 0.92 V and violates the requirement. A higher current rating does not automatically remove path drop; a capacitor cannot permanently repair DC drop; reducing resistance directly fixes the steady-state problem in this case.

**在中间实验调整路径电阻和电容，亲眼判断哪些方案真的修复问题。**

In the central experiment, change path resistance and capacitance to see which alternatives actually repair the fault.

## 02 不可省略的物理：电场如何交付能量 / Indispensable physics: how electric fields deliver energy

电荷是物理属性，而不是燃料。电池依靠非静电过程维持电动势；导体中的电场对载流子施力 F = qE。在静电近似中，ΔU = qΔV。1 C 正电荷沿电势下降 1 V，电场做功 1 J。

Charge is a physical property, not fuel. A battery maintains electromotive force through non-electrostatic processes; the electric field in a conductor exerts force F = qE on carriers. In the electrostatic approximation, ΔU = qΔV. When 1 C of positive charge moves down a potential difference of 1 V, the field does 1 J of work.

电流 $I=dQ/dt$ 表示单位时间通过截面的净电荷。金属中电子漂移与约定电流反向。接通电路时，电磁扰动传播通常远快于电子漂移。能量传输不能简化成电子从电池跑到负载被消耗：电磁场承担能量流。

Current I is the net charge crossing a section per unit time. In metals, electron drift is opposite to conventional current. When a circuit closes, electromagnetic disturbances generally propagate much faster than electron drift. Energy transfer is not simply electrons traveling from the battery to the load and being consumed: electromagnetic fields carry energy.

对于工程尺度的低频集中参数模型，我们不必每次求解 Maxwell 方程。把场的行为抽象成端口电压、电流、电阻和电容，但必须明确何时这种抽象失效。P = VI 是端口功率，电荷守恒与能量守恒是两回事。

For low-frequency lumped models at engineering scales, we need not solve Maxwell's equations every time. We abstract field behavior into terminal voltage, current, resistance and capacitance, but must know when that abstraction fails. P = VI is terminal power; charge conservation and energy conservation are distinct.

## 03 从材料到路径电阻：为什么微型化会制造新问题 / From materials to path resistance: why miniaturization introduces new problems

均匀导体的近似关系：

Approximate relation for a uniform conductor:

$$
R=\frac{\rho\ell}{A}
$$

铜在室温附近的体电阻率约为 1.7×10⁻⁸ Ω·m；长度增大十倍，其他不变时电阻增大十倍；横截面减半，电阻翻倍。

Bulk copper resistivity near room temperature is approximately 1.7×10⁻⁸ Ω·m. Ten times the length gives ten times the resistance, all else equal; halving the cross section doubles resistance.

例：长 10 mm、宽 100 µm、厚 10 µm 的理想铜线，R ≈ 0.17 Ω，1 A 时压降约 170 mV，远超 50 mV 预算。实际 PCB 和芯片互连还包含回流路径、过孔、接触电阻、温度和尺寸效应；纳米互连不能直接套用体电阻率。

Example: an ideal copper trace 10 mm long, 100 µm wide and 10 µm thick has R ≈ 0.17 Ω. At 1 A the drop is about 170 mV, far beyond the 50 mV budget. Real PCB and chip interconnects also involve return paths, vias, contact resistance, temperature and size effects; bulk resistivity cannot be applied directly to nanoscale interconnects.

这就是电源平面、多层互连、更短供电路径和局部去耦存在的工程理由之一。不是因为铜线不够先进，而是几何、材料与电流共同施加约束。

This is one engineering reason for power planes, multilayer interconnects, shorter supply paths and local decoupling. Geometry, material and current jointly impose constraints; the issue is not that copper is insufficiently advanced.

## 04 从直流走向动态：电容争取的是时间 / From DC to dynamics: a capacitor buys time

![电容争取时间：相同稳态、不同跌落速度 / Same final voltage, different droop rates](figures/rc-time.svg)


电源 Vs 通过路径电阻 R 向负载节点供电，节点并联理想电容 C。假设负载为理想电流源，从 I0 突然变化到 I1，忽略寄生电感与 ESR。

A source Vs supplies a load node through resistance R, with an ideal capacitor C in parallel at the node. Assume an ideal load current source stepping from I0 to I1, neglecting parasitic inductance and ESR.

由节点电流守恒：

By conservation of current at the node:

$$
\frac{V_s-V}{R}=I_{\mathrm{load}}+C\frac{dV}{dt}
$$

整理得到 dV/dt = (Vs−RI_load−V)/(RC)。初始稳态 V0 = Vs−RI0，最终稳态 V∞ = Vs−RI1。解为：

Rearrange to obtain dV/dt = (Vs−RI_load−V)/(RC). The initial steady state is V0 = Vs−RI0 and the final steady state is V∞ = Vs−RI1. The solution is:

$$
V(t)=V_{\infty}+(V_0-V_{\infty})e^{-t/(RC)}
$$

因此 C 越大，电压下跌越慢，但最终值不变。当 R=80 mΩ、C=100 µF、I0=0.1 A、I1=1 A 时，时间常数为 8 µs。V0=0.992 V，V∞=0.920 V。跌至 0.95 V 的时刻为 −8 ln(0.030/0.072) ≈ 7.0 µs。

Larger C slows the voltage decline but leaves its final value unchanged. For R=80 mΩ, C=100 µF, I0=0.1 A and I1=1 A, the time constant is 8 µs. V0=0.992 V and V∞=0.920 V. The time to reach 0.95 V is −8 ln(0.030/0.072) ≈ 7.0 µs.

如果工作负载只持续几微秒，电容可能有用；如果负载持续足够长，必须修复直流供电。这是从静态设计转向动态系统的必要步骤。

A capacitor may help if the workload lasts only a few microseconds; for sufficiently sustained load, DC delivery must be repaired. This is a necessary step from static design to dynamic systems.

## 05 如何把现象变成可验收的设计 / Turn a phenomenon into an acceptance criterion

设置负载脉冲时间 5 µs，使用上面的模型，最小理想电容 C_min = T/[R ln((V0−V∞)/(Vmin−V∞))]，约 71.4 µF。若脉冲变为 50 µs，则约 714 µF。实际选择必须考虑偏压降容、ESR、ESL、容差及电源恢复，不能把这个结果当采购规格。

For a 5 µs load pulse, the model gives minimum ideal capacitance C_min = T/[R ln((V0−V∞)/(Vmin−V∞))], approximately 71.4 µF. A 50 µs pulse requires about 714 µF. Real selection must account for DC-bias derating, ESR, ESL, tolerance and supply recovery; this is not a purchasing specification.

另一个初步预算方法是目标阻抗 Z_target = ΔV/ΔI。本例以初始节点 0.992 V 为基准，剩余预算为 42 mV，故 42 mV / 0.9 A ≈ 46.7 mΩ。这是动态阻抗设计的粗略起点，不是取代完整频域分析的公式。若忽略初始压降得到 55.6 mΩ，会高估余量。

Another preliminary budget is target impedance Z_target = ΔV/ΔI. Starting at the initial node voltage of 0.992 V leaves 42 mV; 42 mV / 0.9 A ≈ 46.7 mΩ. This is a rough starting point for dynamic impedance design, not a substitute for full frequency-domain analysis. Ignoring initial drop gives 55.6 mΩ and overestimates margin.

故障定位：若直流稳定后仍偏低，查路径与调节；若短暂下陷后恢复，查电流阶跃、去耦及调节器响应；若出现振铃，纯 RC 不够，需要引入 L、ESR 和控制环路。

Diagnose by symptom: a persistently low DC voltage points to the path and regulation; a temporary dip followed by recovery calls for inspection of the current step, decoupling and regulator response; ringing requires inductance, ESR and the control loop beyond a pure RC model.

## 06 为什么不能直接把电压提高？ / Why not simply raise the voltage?

稳态线性负载的功率 P=V²/R。CMOS 的动态功耗近似 P_dyn=αCV²f，其中 α 的定义决定计数约定；提高电压会增加切换能量。低电压也会使晶体管驱动能力和时序裕量变差。

Steady power in a linear resistive load is P=V²/R. CMOS dynamic power is approximately P_dyn=αCV²f, where the definition of α determines the counting convention. Raising voltage increases switching energy. Lower voltage can reduce transistor drive and timing margin.

同时，若负载功率固定，供电电压降低意味着电流增大，路径损耗 I²R 增大。芯片内部的切换功耗与供电路径的输送损耗是两个不同约束。不能拿同一个平方律解释所有情况。

At fixed load power, reducing supply voltage increases current and path loss I²R. Internal switching power and delivery-path loss are different constraints; one square-law argument cannot explain every situation.

真正的设计问题不是“电压越低越好”，而是如何满足时序、功耗、温升、压降和稳定性共同约束。

The real design problem is not to minimize voltage alone, but to meet timing, power, temperature rise, voltage drop and stability constraints jointly.

## 07 三个反证与独立设计任务 / Three counterexamples and an independent design task

- 反证一：把电容增大十倍，保持 80 mΩ 路径，验证最终电压仍是 0.92 V。 / Counterexample 1: increase capacitance tenfold while keeping the 80 mΩ path; verify that final voltage remains 0.92 V.
- 反证二：把路径降至 20 mΩ，验证 1 A 稳态电压为 0.98 V；即使电容很小，理想 RC 模型也不跨越 0.95 V。 / Counterexample 2: reduce path resistance to 20 mΩ and verify 0.98 V at 1 A steady state; even with very small capacitance, the ideal RC model does not cross 0.95 V.
- 反证三：把脉冲持续时间拉长，验证原来可通过的电容方案变为失败。 / Counterexample 3: extend pulse duration and verify that a previously passing capacitor design fails.
- 设计任务：在 80 mΩ 路径不可修改、负载脉冲 10 µs 的条件下，预测最小理想电容，再用交互实验验收。说明为什么不能据此直接承诺真实芯片不会复位。 / Design task: with the 80 mΩ path fixed and a 10 µs load pulse, predict the minimum ideal capacitance, then test it interactively. Explain why this cannot guarantee that a real chip will not reset.

前面的 RC 实验不模拟实际晶体管电流、电源控制环、传输线、寄生电感、ESR 或热耦合；后续 RLC 实验补入路径电感与 ESR。所有短路探索仅限仿真。

The preceding RC experiment excludes actual transistor currents, supply control loops, transmission lines, parasitic inductance, ESR and thermal coupling. Later RLC experiments add path inductance and ESR. Explore shorts only in simulation.

## 08 电容为何可能制造新的故障：频域阻抗 / Why capacitors can introduce new faults: frequency-domain impedance

前面的 RC 模型能够解释下陷，却不能解释振铃。导线并非只有电阻：变化的电流建立变化的磁场，电感储存磁场能量 L I²/2，电容储存电场能量 C V²/2。电感和电容交换能量，损耗不足时便会形成共振。

RC explains droop but not ringing. A wire has more than resistance: changing current creates a changing magnetic field. Inductors store magnetic energy LI²/2 and capacitors store electric energy CV²/2. Their energy exchange can resonate when losses are insufficient.

设理想稳压源在小信号分析中为交流地，供电路径为 R+jωL，去耦电容支路为 ESR+1/(jωC)。负载电流扰动看到的阻抗是两者并联：

Treat the ideal regulated source as AC ground in small-signal analysis. The supply path is R+jωL, and the decoupling branch is ESR+1/(jωC). The load-current disturbance sees their parallel impedance:

$$
Z=\frac{Z_sZ_c}{Z_s+Z_c}
$$

对单频电流扰动，电压幅度为 |Z|·|ΔI|。这不是任意脉冲的峰值公式。

For a single-frequency current disturbance, voltage amplitude is |Z|·|ΔI|. This is not a peak formula for arbitrary pulses.

从 KCL 得到 ΔV/Zs + ΔV/Zc = −ΔI，故 ΔV = −ZΔI。低频电容近似开路，阻抗趋近 R；高频理想电容趋近短路（有 ESR 时趋近 ESR）。两支路的虚部可能抵消，使分母变小。忽略损耗时共振频率 f0 = 1/(2π√LC)。有限损耗时真正的峰值可能偏移。

KCL gives ΔV/Zs + ΔV/Zc = −ΔI, hence ΔV = −ZΔI. At low frequency the capacitor approaches an open circuit and impedance approaches R; at high frequency the ideal capacitor approaches a short (or ESR if present). Branch reactances may cancel, reducing the denominator. Neglecting loss, resonance is at f0 = 1/(2π√LC). Finite losses can shift the actual peak.

**反直觉实验：** 令 R=10 mΩ、L=10 nH、C=1 µF、ESR=2 mΩ。无损共振参考频率约 1.59 MHz。此时电感和电容的电抗幅值均为 0.1 Ω，分母约 0.012 Ω，阻抗约 0.84 Ω，远高于直流 10 mΩ。0.1 A 的正弦扰动可造成约 84 mV 幅度的电压波动。在同一频率，没有电容时路径阻抗约 0.1005 Ω，扰动约 10 mV。于是出现了加电容反而恶化某个频率的严格反例。

Counterintuitive experiment: set R=10 mΩ, L=10 nH, C=1 µF and ESR=2 mΩ. The lossless resonance reference is about 1.59 MHz. Both reactance magnitudes are 0.1 Ω, the denominator is about 0.012 Ω, and impedance is about 0.84 Ω, far above the 10 mΩ DC value. A 0.1 A sinusoidal disturbance produces about 84 mV of voltage amplitude. Without the capacitor at the same frequency, path impedance is about 0.1005 Ω and the disturbance about 10 mV. Adding capacitance can therefore make a particular frequency worse.

真实设计不是盲目堆电容，而是控制目标频带内的阻抗。适度增加 ESR 可以抑制峰值，却可能增加高频阻抗与损耗；减小供电路径电感可以移动共振位置；增加电容可能移动峰值，而非消灭峰值。并联多个具有 ESL 的电容还可能产生反谐振，此处未模拟。

Real design controls impedance across the target band rather than blindly adding capacitors. Moderate ESR can suppress a peak while increasing high-frequency impedance and loss; reducing path inductance moves resonance; adding capacitance may move rather than remove a peak. Parallel capacitors with ESL can introduce antiresonance, which is not modeled here.

**独立任务：** 假设静态端电压为 0.99 V，最低允许电压 0.95 V，则 0.1 A 单频扰动的阻抗预算为 0.4 Ω。用实验寻找 10 kHz–10 MHz 频带内全部采样点满足约束的方案。解释为什么通过离散扫描并不等于证明连续频带、真实开关波形或真实硬件全部通过。

Independent task: with a static terminal voltage of 0.99 V and a minimum of 0.95 V, a 0.1 A single-frequency disturbance has an impedance budget of 0.4 Ω. Find a design passing every sampled point between 10 kHz and 10 MHz. Explain why a discrete sweep does not prove compliance across the continuous band, actual switching waveforms or real hardware.

这套思考可以迁移到音频滤波、机械减振、控制系统、射频匹配：先识别储能结构，再识别耗散结构，最后找出系统会放大扰动的频段。不要只看静态指标。

Transfer this reasoning to audio filtering, mechanical vibration isolation, control and RF matching: identify energy storage, then dissipation, then the frequencies at which the system amplifies disturbances. Do not rely only on static metrics.

## 09 同一电路的两张脸：示波器振铃与频谱共振 / Two faces of the same circuit: ringing and spectral resonance

之前的阻抗实验只回答单频稳态问题。现在把同一个 R-L / ESR-C 电路接到阶跃负载，用两个状态描述它：电感电流 i、理想电容内部电压 u。节点电压 v = u + ESR·(i−Iload)。

The impedance experiment answers only the single-frequency steady-state question. Now apply a load step to the same R-L / ESR-C circuit and describe two states: inductor current i and ideal capacitor internal voltage u. Node voltage is v = u + ESR·(i−Iload).

KCL：C du/dt = i−Iload。KVL：L di/dt = Vs−Ri−v。固定阶跃后的 Iload，消去 i，可得：

KCL: C du/dt = i−Iload. KVL: L di/dt = Vs−Ri−v. With Iload fixed after the step, eliminate i to obtain:

$$
LC\frac{d^2u}{dt^2}+(R+\mathrm{ESR})C\frac{du}{dt}+u=V_s-RI_{\mathrm{load}}
$$

初始电感电流与电容内部电压连续，而 ESR 允许节点电压瞬间跳变。

Initial inductor current and internal capacitor voltage are continuous; ESR allows the node voltage to jump instantaneously.

无损自然角频率 ω0=1/√(LC)，阻尼比 ζ=(R+ESR)√(C/L)/2。ζ<1 欠阻尼，ζ=1 临界阻尼，ζ>1 过阻尼。阻尼越大不一定越好：ESR 引起的瞬时压降也会增大。频域阻抗峰和时域振铃共享同一组极点，但峰值频率和振铃频率一般不完全相同。

The lossless natural angular frequency is ω0=1/√(LC), and damping ratio is ζ=(R+ESR)√(C/L)/2. ζ<1 is underdamped, ζ=1 critically damped and ζ>1 overdamped. More damping is not always better: ESR also increases instantaneous drop. Frequency-domain impedance peaks and time-domain ringing share poles, but their peak and ringing frequencies generally differ.

能量账本：Vs·i = R·i² + ESR·(i−Iload)² + v·Iload + d(Li²/2+Cu²/2)/dt。每一项都是 W，储能项可以为负，说明电感或电容正在释放能量。这个关系比仅验证一条曲线更有诊断意义。

Energy ledger: Vs·i = R·i² + ESR·(i−Iload)² + v·Iload + d(Li²/2+Cu²/2)/dt. Each term is in watts. Negative stored-energy rate means the inductor or capacitor is releasing energy. This relation is more diagnostically useful than checking a single curve.

**任务：** 从 0.1 A 跃升至 0.2 A，比较低损耗、临界阻尼和大 ESR。判断哪一方案的瞬时跌落最小、哪一方案振铃最小；不要把两者误认为同一指标。用频域实验同一组参数对照。两处案例均为合成电路，不是硬件实测。

Task: step from 0.1 A to 0.2 A and compare low loss, critical damping and high ESR. Identify the smallest instantaneous drop and the least ringing; do not confuse these metrics. Compare the same parameters in the frequency-domain experiment. Both examples are synthetic circuits, not measured hardware.

独立数值复核：用阶跃响应导数的数值傅里叶积分（包含 ESR 瞬时跳变）恢复频域阻抗，与 pdn.js 的解析复阻抗比较；同时核验 KCL、KVL 和瞬时功率守恒。有限积分长度与步长存在误差。

Independent numerical cross-check: recover frequency-domain impedance from a numerical Fourier integral of the step-response derivative, including the ESR jump, and compare with the analytical complex impedance in pdn.js. Also check KCL, KVL and instantaneous power balance. Finite integration length and step size introduce error.

参考：[MIT 6.071J 二阶电路瞬态](https://ocw.mit.edu/courses/6-071j-introduction-to-electronics-signals-and-measurement-spring-2006/resources/16_transint_rlc2/)；[MPS PDN 阻抗设计](https://www.monolithicpower.com/learning/resources/meeting-the-impedance-mask-strategies-for-pdn-design-and-optimization)。

References above: MIT second-order RLC transients and MPS PDN impedance design.

## 10 导线何时不再是导线？从集中参数到传播 / When is a wire no longer just a wire? From lumped elements to propagation

假设一块控制板发送 1 V 边沿到 30 cm 外的接收器，传播速度取 1.5×10⁸ m/s，单程延迟为 2 ns。若边沿上升时间为 0.2 ns，接收器不可能与发送端同时改变电压。此前 KCL/KVL 集中参数模型的瞬时节点假设已不够用。

Suppose a board sends a 1 V edge to a receiver 30 cm away at 1.5×10⁸ m/s, giving a 2 ns one-way delay. With a 0.2 ns rise time, the receiver voltage cannot change simultaneously with the transmitter. The instantaneous-node assumption of the lumped KCL/KVL model is no longer sufficient.

导体和回流路径周围存在电场、磁场。把每单位长度的电容 C′ 与电感 L′ 分布到整条线，忽略损耗时，微小线段满足 ∂v/∂x=−L′∂i/∂t，∂i/∂x=−C′∂v/∂t。再消去 i，得到：

Electric and magnetic fields surround conductors and return paths. Distribute capacitance C′ and inductance L′ per unit length along the line. Neglecting losses, a small segment satisfies ∂v/∂x=−L′∂i/∂t and ∂i/∂x=−C′∂v/∂t. Eliminating i gives:

$$
\frac{\partial^2v}{\partial x^2}=L'C'\frac{\partial^2v}{\partial t^2}
$$

这就是一维波动方程。传播速度 vp=1/√(L′C′)，特性阻抗 Z0=√(L′/C′)，不是铜线的直流电阻。

This is the one-dimensional wave equation. Propagation speed is vp=1/√(L′C′) and characteristic impedance is Z0=√(L′/C′), not the DC resistance of copper.

对向前传播的波，电压与电流之比为 Z0。对反向波，电流符号相反。负载边界要求 v=RL·i，于是 (V+ + V−)=RL(V+−V−)/Z0，整理得反射系数：

For a forward wave, voltage divided by current equals Z0; for a backward wave the current sign reverses. The load boundary requires v=RL·i, hence (V+ + V−)=RL(V+−V−)/Z0, giving the reflection coefficient:

$$
\Gamma_L=\frac{R_L-Z_0}{R_L+Z_0}
$$

源端反射系数 ΓS=(RS−Z0)/(RS+Z0)。

The source reflection coefficient is ΓS=(RS−Z0)/(RS+Z0).

案例：RS=10 Ω、RL=100 Ω、Z0=50 Ω。首发波 1×50/(10+50)=0.8333 V。负载首次到达时为 0.8333×(1+1/3)=1.1111 V，超过电源电压；下一次到达后为 0.8642 V，最终趋于 0.9091 V。不是违反能量守恒，而是波的叠加；反射会在两端不断重新分配。

Example: RS=10 Ω, RL=100 Ω and Z0=50 Ω. The launched wave is 1×50/(10+50)=0.8333 V. At first arrival the load voltage is 0.8333×(1+1/3)=1.1111 V, above the source voltage. After the next arrival it is 0.8642 V and eventually approaches 0.9091 V. Wave superposition redistributes reflections between both ends; this does not violate energy conservation.

**工程挑战：** 让负载匹配为 50 Ω，反射消失，但直流分压也改变。再把源端匹配为 50 Ω、负载恢复 100 Ω，观察源端吸收反射。匹配不是免费午餐：要同时考虑接收电平、功耗、驱动能力与边沿。

Engineering challenge: match the load to 50 Ω to remove reflection, noting the changed DC divider. Then match the source to 50 Ω and restore the 100 Ω load; observe the source absorbing reflections. Matching is not free: consider receiver level, power, drive capability and edge rate together.

经验判断：单程传播延迟与信号上升时间相比不可忽略时，应考虑分布参数。常用的 td≈tr/6 只是保守筛查规则，不是普适物理边界；真实限制依赖误差预算、拓扑与频谱。时钟频率低也可能拥有很快的边沿。

Rule of thumb: when one-way propagation delay is not negligible compared with rise time, consider distributed models. The common td≈tr/6 rule is a conservative screening heuristic, not a universal physical boundary; the actual limit depends on the error budget, topology and spectrum. A low clock frequency can still have fast edges.

本实验使用理想阶跃和无损均匀传输线、纯电阻源与负载；不模拟有限上升时间、趋肤效应、介质损耗、串扰或连接器。延迟和阻抗是教学参数。它连接 PCB 高速信号、芯片互连、USB/以太网物理层和射频，而不把这些协议等同于传输线本身。

This experiment uses ideal steps, a uniform lossless line and purely resistive source and load. It excludes finite rise time, skin effect, dielectric loss, crosstalk and connectors. Delay and impedance are teaching parameters. The ideas connect high-speed PCBs, chip interconnects, USB/Ethernet physical layers and RF without equating those protocols with a transmission line.

## 11 下一次技术跃迁：能量与控制分离 / The next leap: separating energy from control

如果要让一百万个元件分别控制自己的能量流，不能让每个传感器直接承担负载电流。于是出现继电器：一条低功率控制路径改变另一条独立供电路径的导通状态。继电器又受到机械速度、寿命与尺寸约束，促使我们寻找无机械运动的器件。下一章从这个矛盾进入晶体管，不从 PN 结名词列表开始。

To let a million components control their own energy flows, each sensor cannot directly carry the load current. A relay allows a low-power control path to change conduction in a separate supply path. Mechanical speed, lifetime and size limits then motivate devices without mechanical motion. The next chapter will enter transistors through this tension, not a list of PN-junction terms.

## 参考与复现 / References and reproduction

- [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2)：电场、电路与能量。 / Electric fields, circuits and energy.
- [MIT 6.002 Circuits and Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/)：集中参数抽象与一阶动态。 / Lumped abstractions and first-order dynamics.
- rail.js：原创解析模型；rail.test.cjs：独立数值基准。案例参数是作者设定的教学值，不是厂商数据。更早的电荷与功率入门实验保留在页面下方。 / rail.js contains the original analytical model; rail.test.cjs contains independent numerical benchmarks. Parameters are teaching values selected by the author, not vendor data. Earlier introductory charge and power experiments remain below the workspace.
