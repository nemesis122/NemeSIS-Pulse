# NemeSIS Pulse

**[Download Pulse 2.0.0 for Windows x64](https://github.com/nemesis122/NemeSIS-Pulse/releases/download/v2.0.0/NemeSIS-Pulse-2.0.0-Windows-x64.zip)** · [Release notes and checksum](https://github.com/nemesis122/NemeSIS-Pulse/releases/tag/v2.0.0) · [Website and animated gallery](https://nemesis122.github.io/NemeSIS-Pulse/)

Pulse shows CPU, GPU, memory, drive and network readings along any edge of your Windows desktop. The instruments respond to changes in load and temperature.

**895 designs in 28 collections** · Portable Windows x64 app · Free for personal, non-commercial use

## New in 2.0.0

Try [180 new designs](https://nemesis122.github.io/NemeSIS-Pulse/#designs). Select **Auto** for a complete heating and cooling cycle, or compare **Cold** and **Hot**. The gallery uses simulated readings.

| Collection | Added | Try in Design Studio |
| --- | ---: | --- |
| Blackline | 10 | 716 Tidal Crown and 725 Leviathan |
| Atelier 50 | 50 | 726 Umbra X and 775 Fjord |
| Liquid Prestige | 60 | 776 Deep Current and 807 Glacier Spine |
| Analog Prestige | 20 | 836 Royal Gold and 841 Grand Maestro |
| Instrument Collection | 40 | 858 Lift Sixteen and 895 Oscilloscope |

<p align="center">
  <img width="23%" alt="Obsidian Vault" src="docs/screens/761-cool.webp">
  <img width="23%" alt="Deep Current" src="docs/screens/776-cool.webp">
  <img width="23%" alt="Royal Gold" src="docs/screens/836-cool.webp">
  <img width="23%" alt="Lift Sixteen" src="docs/screens/858-cool.webp">
</p>

Profiles now include **Export** and **Import**. The catalogue runs from **1 to 895** without gaps.

The 20 Hardware Prestige designs have heavier instrument frames and updated coolant animation. On 137 Memory · Ferro, 138 Hydro · Ferro and 139 Plasma · Ferro, the glass highlight follows the peaks of the liquid. When you leave Load test, the affected instruments resume their previous motion and peak markers keep the real readings.

Try **697 Sapphire Socket** in Blackline. In **Water & Animation**, adjust fibre optics, network pulses and drive activity separately.

## Choose your readings

Open **Design Studio → Sensors** in any of the 895 designs. The controls stay in the same order, and your profile keeps your selection when you change designs.

- **Design default** keeps the original instrument layout.
- **Custom** lets you select individual readings or whole groups. Grey options are unavailable on your current setup.
- **All available** shows the readings your PC provides. Use the square for split view, the arrow to fold the panel, and the wheel or page arrows to move between pages.

**Other fans** shows additional fan speeds separately from CPU, GPU, SYS 1, SYS 2 and Pump. Each assigned fan appears once. A reported 0 RPM is a valid reading. Pulse can also read the memory type and configured transfer rate when the RAM widget is hidden.

[Explore the sensor controls](https://nemesis122.github.io/NemeSIS-Pulse/#studio)

## Getting started

1. Download the **Windows x64 ZIP** above and extract it into a writable folder. The .NET runtime is included.
2. Run **NemeSIS Pulse.exe**. Select the sliders at the top of the sidebar to open Design Studio.
3. Pick a design. Use **Load test** to preview changing readings without putting the PC under load.
4. Select a monitor and edge under **Position & Layout**. Turn on **Reserve space** to keep maximised windows clear of Pulse.
5. Choose devices in **Sensors** and save your layout in **Profiles**.

**Your profiles** · Choose **Profiles → Export** to save your settings, profiles, favourites and menu language. Choose **Import** to restore a compatible file. After you confirm, Pulse backs up the current settings in `Backups` and applies the imported setup. Windows startup and administrator preferences stay local. Keep exported files private because they may include device names.

The automatic GitHub source archives contain the website and documentation. To run Pulse, use the Windows x64 ZIP.

## Screen layouts

![Pulse on the left, right, top and bottom edges](gallery/screen-positions.webp)

Use the vertical sidebar on the left or right, or a compact horizontal bar on the top or bottom. The vertical width slider runs from 300 to 740 pixels in 10-pixel steps. New profiles start at 460 pixels.

## Design Studio

![Design Studio with 895 designs and Deep Current selected](docs/art/settings-designs.png)

Hover over a card to preview movement. Select its heart to keep a favourite. Design Studio supports English and German. The sidebar labels stay in English.

![Screen edge, size and reserved space](docs/art/settings-layout.png)

![Sensor selection and reading options](docs/art/settings-sensors.png)

In **Sensors**, choose the hardware to monitor. Switch hardware names, the second reading line and fan speeds on or off. In Crystal Prestige, enable **Extra readings** and **Mainboard** to show supported board readings inside the case.

![Other fans and the Carbon Mist motherboard display](docs/art/settings-cooling.png)

![Metal, glass and text settings](docs/art/settings-appearance.png)

Choose Black Titanium, Chrome or Black Diamond. Adjust text size, colours and temperature units. Side pipes and the moving light streak can be toggled separately.

![Water colour and animation controls](docs/art/settings-water.png)

Choose **Original** or try Ice, Blue, Jade, Iris, Mercury, Emerald Green, Arctic Cyan, Deep Petrol or Ocean Teal. Temperature warnings remain independent of the selected colour.

## Missing readings

Available readings depend on your hardware, drivers and permissions. Check **System** if a sensor is missing. Some CPU readings require administrator access and the optional [PawnIO driver](https://pawnio.eu/). Use **Start with Windows** to configure login startup. The scheduled task uses a ten-second delay. Windows may ask for confirmation when elevated startup is configured.

## License and components

The [Personal Use License](LICENSE) covers the original application and artwork. Please share the [official download page](https://github.com/nemesis122/NemeSIS-Pulse/releases/latest). The included dependencies retain their own [licenses and corresponding source information](THIRD-PARTY.md).
