# NemeSIS Pulse

**[Download Pulse 1.3.0 for Windows x64](https://github.com/nemesis122/NemeSIS-Pulse/releases/download/v1.3.0/NemeSIS-Pulse-1.3.0-Windows-x64.zip)** · [Official website](https://nemesis122.github.io/NemeSIS-Pulse/) · [Release notes and checksum](https://github.com/nemesis122/NemeSIS-Pulse/releases/tag/v1.3.0) · [Explore all 269 designs](https://nemesis122.github.io/NemeSIS-Pulse/#designs)

Pulse shows CPU, GPU, memory, drive and network readings along any edge of your Windows desktop. Each glass instrument responds to sensor data. The numbers stay visible as the water moves.

**269 designs in 12 collections** · Portable Windows x64 app · Free for personal, non-commercial use

## New in 1.3.0

**Elemental** adds 31 designs. In Tesla Chamber, arcs cross the glass. In Plasma Sphere they fan out from the centre. Search for 235, 236 or 239 in Design Studio.

![235 Tesla Chamber, 236 Plasma Sphere and 239 High Voltage at three simulated loads](gallery/elemental.png)

**Kinetic** adds 10 designs. Try the drifting jellyfish in 279, watch the pins move in 271 or see gold seams light up in 277.

![279 Glass Jellyfish, 271 Titanium Matrix and 277 Black Kintsugi with simulated readings](gallery/kinetic.png)

New profiles start with **Crystal Ultra** and **82 Classic Tank**. We darkened the interiors of 148 designs to make the moving details easier to see. Shorter core tubes leave more space for CPU and GPU graphics in vertical layouts.

## Crystal Hardware

![226 Plus with fan speeds and power supply voltages, 227 Compact with larger instruments, and 228 Fans with fan speeds](gallery/crystal-hardware.png)

Choose **Designs → Hardware** and search for a number. These screenshots show simulated sensor readings.

| Design | What it shows |
| --- | --- |
| 225 Crystal Hardware | The original layout with photos of PC components beside the readings |
| 226 Crystal Hardware Plus | The glass instrument layout with fan speeds and power supply voltages |
| 227 Crystal Hardware Compact | More room for CPU, GPU, memory, storage and network panels |
| 228 Crystal Hardware Fans | The instrument layout with fan speeds and no separate power supply panel |

The extra panels appear when sensors report values and Essentials is off. Supported systems can show up to two case fans, GPU and CPU fans, and the +12 V, +5 V and +3.3 V rails. Both network directions use your accent colour. Each can turn red independently.

## Getting started

1. Download the **Windows x64 ZIP** above and extract it into a writable folder. The .NET runtime is included.
2. Run **NemeSIS Pulse.exe**. Select the sliders at the top of the sidebar to open Design Studio.
3. Pick a design. Use **Load test** to preview changing readings without putting the PC under load.
4. Select a monitor and edge under **Position & Layout**. Turn on **Reserve space** to keep maximised windows clear of Pulse.
5. Choose devices in **Sensors** and save your layout in **Profiles**.

**Updating** · Exit Pulse from the notification area. Keep a backup of `pulse-settings.json` and place it beside the new EXE to keep your profiles and favourites. The automatic archives labelled “Source code” contain this public website and its documentation. Use the Windows ZIP to run Pulse.

## Water Lab, Crystal Atelier and Pulse Elements

![190 Pour Calibre, 137 Memory Ferro and 201 Liquid Chrome at three simulated loads](gallery/collections.png)

Try **190 Pour Calibre** in Crystal Atelier for a pouring instrument, **137 Memory · Ferro** in Water Lab for magnetic fluid or **201 Liquid Chrome** in Pulse Elements for a metallic finish.

### More favourites

![82 Classic Tank, 01 Blackwater and 97 Black Diamond Elite](gallery/glass.png)

**82 Classic Tank** in Black Titanium remains the default. The water level follows processor load. Temperature controls its colour when temperature tinting is enabled.

![35 Fiber Matrix, 44 Moon Drop and 57 Liquid Gyroscope](gallery/motion.png)

![117 Twin Tide, 125 Hydro Stroke and 127 Tidal Pendulum](gallery/new-instruments.png)

## Screen layouts

![Pulse on the left, right, top and bottom edges](gallery/screen-positions.webp)

Use the vertical sidebar on the left or right, or a compact horizontal bar on the top or bottom. The vertical width slider runs from 300 to 740 pixels in 10-pixel steps. New profiles start at 560 pixels. Existing profiles keep their saved widths.

## Design Studio

![Design selection with a preview of Plasma Sphere](gallery/settings-designs.png)

Hover over a card to preview movement. Select its heart to keep a favourite. Design Studio supports English and German. The sidebar labels stay in English.

![Screen edge, size and reserved space](gallery/settings-layout.png)

![Sensor selection and reading options](gallery/settings-sensors.png)

In **Sensors**, choose the hardware to monitor. Switch hardware names, the second reading line and fan speeds on or off. CPU and GPU fan readings require a supported RPM sensor.

![Metal, glass and text settings](gallery/settings-appearance.png)

Choose Black Titanium, Chrome or Black Diamond. Adjust text size, colours and temperature units. Side pipes and the moving light streak can be toggled separately.

![Water colour and animation controls](gallery/settings-water.png)

Choose **Ice**, **Blue**, **Jade** or **Iris** under **Water & Animation**. The cold-water colour also applies to the core tubes. Warning colours remain independent.

## Missing readings

Available readings depend on your hardware, drivers and permissions. Check **System** if a sensor is missing. Some CPU readings require administrator access and the optional [PawnIO driver](https://pawnio.eu/). Use **Start with Windows** to configure login startup. The scheduled task uses a ten-second delay. Windows may ask for confirmation when elevated startup is configured.

## License and components

The [Personal Use License](LICENSE) covers the original application and artwork. Please share the [official download page](https://github.com/nemesis122/NemeSIS-Pulse/releases/latest). The included dependencies retain their own [licenses and corresponding source information](THIRD-PARTY.md).
