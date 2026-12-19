# Third-party components

The [Windows download](https://github.com/nemesis122/NemeSIS-Pulse/releases/tag/v1.0.0) includes license texts in `Notices`. Open **Design Studio → About → Notices** to read them in Pulse. The personal use restriction applies to the original Pulse software and artwork. Each dependency keeps its own license.

## Sensor libraries

The following libraries are distributed under the [Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/2.0/).

| Component | Corresponding source |
| --- | --- |
| Open Hardware Monitor 1.0.9513.1, modified driverless subset | `ThirdParty/OpenHardwareMonitor-Driverless-Source.zip` inside the Windows package, based on [this revision](https://github.com/HardwareMonitor/OpenHardwareMonitor/tree/3f6b9b14cf4780281b4771ffc793ea0660138f91) |
| LibreHardwareMonitorLib 0.9.6 | [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/tree/3d331e3370efb858411f19511373eff65a218701) |
| BlackSharp.Core 1.0.7 | [BlackSharp](https://github.com/Blacktempel/BlackSharp/tree/c70b735c6cec123ee8a046ac4a0bc6c606f52cf0) |
| DiskInfoToolkit 1.1.2 | [DiskInfoToolkit](https://github.com/Blacktempel/DiskInfoToolkit/tree/25319eae5781e75bcf141e844ceab2afe94d40ea) |
| RAMSPDToolkit-NDD 1.4.2 | [RAMSPDToolkit](https://github.com/Blacktempel/RAMSPDToolkit/tree/3b47b960e0830fef344624ad5e389675d5f0a1ce) |

## Runtime and graphics

The package includes .NET 8 for Windows x64, Windows Desktop, SkiaSharp 2.88.9, HidSharp 2.6.4 and Mono.Posix.NETStandard 1.0.0. Their accompanying notices are in the Windows package.

## Optional driver

[PawnIO 2.2.0](https://github.com/namazso/PawnIO.Setup/releases/tag/2.2.0) is supplied separately by namazso. Pulse downloads the official installer only when requested. Before opening the setup, Pulse compares its SHA-256 with the expected value.

`1f519a22e47187f70a1379a48ca604981c4fcf694f4e65b734aaa74a9fba3032`
