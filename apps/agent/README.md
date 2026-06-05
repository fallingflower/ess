# Local Agent

本目录预留给本地设备通信 Agent。

建议职责：

- 串口、USB、PLC、Modbus、OPC UA 等协议适配
- 高实时采集与缓冲
- 本地日志收集与诊断
- 与 Electron 桌面端或云端服务进行安全通信

建议后续独立成单独进程或单独可执行程序，避免重型设备逻辑直接堆入 Electron 主进程。
