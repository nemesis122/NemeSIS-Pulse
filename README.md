# NemeSIS Pulse

**[Download Pulse 1.1.1 for Windows x64](https://github.com/nemesis122/NemeSIS-Pulse/releases/download/v1.1.1/NemeSIS-Pulse-1.1.1-Windows-x64.zip)** · [Official website](https://nemesis122.github.io/NemeSIS-Pulse/) · [Release notes](https://github.com/nemesis122/NemeSIS-Pulse/releases/tag/v1.1.1) · [Setup](#getting-started) · [Design Studio](#design-studio)

Pulse turns your hardware readings into a row of working instruments along any edge of your screen. Watch the water rise with CPU load, see which threads are busy and spot a spike in disk activity without opening another window.

**128 designs in seven collections** · Portable Windows x64 app · Free for personal, non-commercial use

![Classic Tank in Black Titanium, Blackwater and Black Diamond Elite](gallery/glass.png)

**82 Classic Tank · 01 Blackwater · 97 Black Diamond Elite**  
Classic Tank puts the readings beside the glass. Blackwater gives the tank the full width of the sidebar. Black Diamond Elite adds a faceted chamber and a swirling drain. All screenshots use sample readings.

## Choose a screen edge

In **Position & Layout**, choose **Left** or **Right** for a full-height sidebar. Choose **Top** or **Bottom** for a compact horizontal bar. The four views show Classic Tank in Black Titanium with the same sample readings.

[![NemeSIS Pulse on the left, right, top and bottom of a monitor](gallery/screen-positions.webp)](https://raw.githubusercontent.com/nemesis122/NemeSIS-Pulse/main/gallery/screen-positions.webp)

## Getting started

1. Download the **Windows x64 ZIP** above. The automatic GitHub source archives contain the public website, documentation and screenshots.
2. Extract the entire package to a writable folder. Run **NemeSIS Pulse.exe**. The .NET runtime is included.
3. Open the sliders at the top of the sidebar. In **Designs**, hover over a card to preview it. Click to apply it or select the heart to save a favourite.
4. Choose **Position & Layout** to select your monitor and screen edge. Enable **Reserve space** to keep maximised windows clear of Pulse.
5. Open **Sensors** to choose your GPU, drives and network adapter. Use **Load test** to preview rising levels and warning colours with simulated readings. Your hardware stays at its current workload.

Pulse starts with **82 Classic Tank** in **Black Titanium**. Settings live in `pulse-settings.json` beside the executable. To keep your profiles when moving Pulse, exit from the tray first and copy the settings file into the new folder.

## Featured designs

### New in 1.1.1

**20 new Crystal Instruments** bring the collection to 22 designs. Search for a number in Design Studio or [browse all 128 designs](https://nemesis122.github.io/NemeSIS-Pulse/#designs).

![Twin Tide, Hydro Stroke and Tidal Pendulum at three different loads](gallery/new-instruments.png)

**117 Twin Tide · 125 Hydro Stroke · 127 Tidal Pendulum**

Twin Tide feeds a glass chamber from both sides. Hydro Stroke pushes water through a cylinder and opens again under sustained load. Tidal Pendulum suspends a moving weight over the water.

**Appearance → Glass scale** adds 0, 50 and 100 to tanks with enough room. Narrower vessels use short ticks or stay clear. The scale is on by default and can be switched off. For exact readings, use the numbers next to each instrument.

The three designs above and the nine below represent all seven collections. Search by number or name within **All** to find a design.

### Light, droplets and moving rings

![Fiber Matrix, Moon Drop and Liquid Gyroscope](gallery/motion.png)

**35 Fiber Matrix · 44 Moon Drop · 57 Liquid Gyroscope**  
Compare fibre paths, falling water and a suspended instrument with moving rings.

### Water under load

![Black Aquarium, Liquid Mainboard XL and Twin Lock](gallery/hardware.png)

**58 Black Aquarium · 75 Liquid Mainboard XL · 54 Twin Lock**  
Follow the inlet in Black Aquarium, watch the coolant move across a motherboard or compare two connected reservoirs under heavy load.

### Analogue instruments

![Studio Zero, Black Meridian and Quantum Flow](gallery/instruments.png)

**108 Studio Zero · 110 Black Meridian · 106 Quantum Flow**  
Studio Zero pairs a needle with a temperature scale. Black Meridian uses round dials and a network globe. Quantum Flow traces activity around a glass sphere.

## Design Studio

![Pulse Design Studio showing the seven collections, favourites and live preview](gallery/settings-designs.png)

| Collection | Designs | Look |
| --- | ---: | --- |
| Pulse | 21 | Full-width tanks, jets and cascades |
| Crystal | 30 | Compact glass vessels with readings beside them |
| Crystal Motion | 18 | Floating, falling and flowing elements |
| Crystal Mechanics | 20 | Pistons, valves and rotating instruments |
| Crystal Signature | 10 | Faceted glass, optical effects and deep chambers |
| Crystal Instruments | 22 | Studio Zero, Black Meridian and 20 new instruments from 117 to 136 |
| Hardware | 7 | Motherboards, racks and workstation layouts |

### Position & Layout

![Display edge, monitor, width and reserved space controls](gallery/settings-layout.png)

Dock Pulse on the left, right, top or bottom. A horizontal layout uses compact instruments. Switch on **Essentials** for fewer details, or hide Pulse while a full-screen application is active.

### Appearance

![Metal finishes, glass scale, text size and colour controls](gallery/settings-appearance.png)

Select **Black Titanium**, **Chrome** or **Black Diamond**. Adjust text size, colours and temperature units. Side pipes and the moving light streak start switched off.

### Water & Animation

![Water colours, temperature threshold and animation controls](gallery/settings-water.png)

- **CPU and GPU** use water level for load and colour for temperature. Each core channel follows its own load and shares the CPU temperature.
- **RAM** follows memory use. **Drives** respond to activity and temperature. Each drive has separate read and write rates.
- **Network** tracks download and upload independently. With load colouring enabled, each direction starts warming at 500 Mbit/s.
- In **Crystal Signature** and **Crystal Instruments**, choose Ice, Blue, Jade or Iris for cold water. Adjust waves, bubbles, reflections and the temperature at which the water turns red.

### Sensors, warnings and profiles

**Sensors** lets you reorder modules, choose devices and pin readings. **Warnings** controls when individual numbers change colour. **Profiles** saves different arrangements. In **System**, enable **Start with Windows** if you want Pulse to start at sign-in. The settings menu supports English and German. Sidebar labels stay in English.

### Missing readings

A dash indicates a missing reading. Device support varies. If Pulse reports restricted access, use **System → Restart as admin** to check again. Some CPU sensors also require the optional [PawnIO driver](https://pawnio.eu/). If it is missing, **Install PawnIO** offers to download the official installer and verify its SHA-256 before requesting Windows approval. Choose the signed standard edition.

## License and components

NemeSIS Pulse is free for **private, non-commercial use** under the [Personal Use License](LICENSE). Please share the [official download page](https://github.com/nemesis122/NemeSIS-Pulse/releases/latest). The original Pulse source code and design files are private. [Third-party notices and source information](THIRD-PARTY.md) apply to the included libraries.
