# ESP32 target replay / ESP32 目标机回放

This ESP-IDF project reuses the portable detector.h implementation without copying its algorithm. It is a serial-output smoke test, not an ADC driver or a real-time acquisition benchmark.

此 ESP-IDF 工程直接复用 detector.h。仅验证目标机整数运算及串口输出，不代表 ADC、实时采样或传感器性能。

With a compatible ESP-IDF 5.x installation and an ESP32-S3 development board:
```sh
cd hardware/esp32
idf.py set-target esp32s3
idf.py build
idf.py -p PORT flash monitor
```
Replace PORT with the actual serial port. Do not connect external analog signals for this test.

预期输出 / Expected: SIGNAL_HUNTER_BEGIN v1, 25 RECORD lines, SIGNAL_HUNTER_END. Events at zero-based indices 4, 11, 19. / 事件索引为 4、11、19，统一输入来自 hardware/vectors.json。

Save one complete plain serial capture as capture.txt and run from repository root: / 保存一次完整纯文本串口记录，在仓库根目录执行：
```sh
node hardware/generate-vectors.cjs --check
node hardware/verify-serial.cjs capture.txt
```
Passing checks content, not physical provenance. / 内容一致性通过不等于实机来源已证明。

Evidence gates: target compilation, physical board flash, captured serial comparison, calibrated ADC acquisition, jitter and power measurements. These are distinct; none is implied by host C tests. / 目标编译、烧录、串口记录验证、ADC 标定与时序功耗实测须分别验收。

Current status: source added; target build and board capture not yet verified.
