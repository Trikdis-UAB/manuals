# Security control panel "FLEXi" SP5

!!! warning "Draft for internal review, not published"
    This page is a working draft. It is built from the **SP5** specification, the firmware designer's terminal notes, the test log, the **Protegus2** app (beta front-end, firmware 1.00, hardware revision 1E7LWB.0), the settings read from a test panel, and the test team's answers and board photo.
    Items marked <span style="color: green;">**[to confirm]**</span> come from the specification or are inferred, and need a check against a production board before publishing. The product name may change to SP10.

## About the control panel

The **"FLEXi" SP5** is an intrusion alarm control panel for small and medium sites: shops, offices, warehouses, service centers, schools and gyms. It has a built-in 4G LTE modem, a LAN port and a 2.4 GHz WiFi module. It reports events to monitoring stations (CMS) and to the **Protegus2** cloud, and it is configured in the **Protegus2** app.

The panel has 10 on-board input/output terminals, a keypad bus and an RS485 bus. With keypads, RS485 expanders and wireless devices it supports up to 192 zones in 16 areas.

### What is new compared with "FLEXi" SP3

<table style="border-collapse: collapse; border: 1px solid #888;">
  <thead>
    <tr><th style="border: 1px solid #888; padding: 0.4em 0.8em;"></th><th style="border: 1px solid #888; padding: 0.4em 0.8em;">"FLEXi" SP3</th><th style="border: 1px solid #888; padding: 0.4em 0.8em;"><strong>"FLEXi" SP5</strong></th></tr>
  </thead>
  <tbody>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Zones</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 64</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 192</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Areas (partitions)</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">8</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">16</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Keypads</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 8</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 16</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Devices on the RS485 bus</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 8</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 32</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Users</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">40</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">up to 1000</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Event log</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">1000 events</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">5000 events</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Event buffer</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">60 events</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">256 events</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">LAN</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">with the E485 module</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">built in</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Temperature sensors</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">1-Wire (Dallas)</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">NTC 10K on any I/O terminal, RS485 and wireless sensors</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Relay output on the board</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">no</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">yes (REL)</td></tr>
    <tr><td style="border: 1px solid #888; padding: 0.4em 0.8em;">Configuration</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;">TrikdisConfig</td><td style="border: 1px solid #888; padding: 0.4em 0.8em;"><strong>Protegus2</strong> app</td></tr>
  </tbody>
</table>

### Specifications

| Parameter | Value |
|---|---|
| Power supply voltage [AC / DC] | 16 V AC or 16–24 V DC, 2.5 A. At 12 V DC the panel can't charge the battery |
| Current consumption | Up to 70 mA (standby)<br>Up to 200 mA (short-term, while sending) |
| Backup power source [BAT] | 12 V lead-acid battery, usually 7 Ah; choose the capacity for the connected equipment (see [Power budget](#power-budget)) |
| Battery charge current | Up to 500 mA |
| Power output for external devices [AUX] | 12 V DC, up to 2 A |
| Siren output [BELL] | 1 A |
| Open-collector output on an I/O terminal | 0.1 A |
| Relay output [REL] | Changeover contacts NC, C, NO; up to 1 A at 30 V DC or 0.3 A at 125 V AC, resistive load |
| Modem EG915U-EU<br>(Europe) | LTE FDD: B1/B3/B5/B7/B8/B20/B28<br>GSM: B2/B3/B5/B8 |
| Modem EG915U-LA<br>(Latin America) | LTE FDD: B2/B3/B4/B5/B7/B8/B28/B66<br>GSM: B2/B3/B5/B8 |
| SIM card | 1, nano-SIM |
| WiFi | 2.4 GHz; DHCP or manual IP |
| LAN | Built in; DHCP or manual IP |
| Event reporting channels | LTE, LAN, WiFi, SMS |
| Report destinations | Two monitoring stations (primary and parallel), each with a backup channel and an SMS fallback; **Protegus2** cloud and app; SMS to users |
| Protocols to the CMS | TRK, TRK8, SIA DC-09 (also its IPcom variant), TL150; TCP/IP, UDP/IP; SMS |
| Event encoding | Contact ID, SIA |
| Report encryption | TRK8, SIA DC-09 and TL150, AES 128 |
| Account (object) number | Up to 6 characters, hexadecimal |
| Internal clock | Yes, with time synchronization (WiFi, SIM, LAN, **Protegus2** cloud, CMS) |
| Event buffer | 256 events |
| Event log | Up to 5000 events; the oldest are deleted automatically. Read and clear it in **Diagnostics → Event Log**. |
| Users | Up to 1000 |
| On-board I/O terminals | 10 (IO1–IO10) |
| Areas | 16 |
| Zones | Up to 192 |
| PGM outputs | Up to 64 |
| Keypads | Up to 16 |
| Temperature, voltage and resistance inputs | Up to 20 sensors |
| Devices on the RS485 bus | Up to 32 |
| Cable length | RS485 bus and keypad bus: up to 100 m each |
| Wireless devices | Up to 42 |
| Operating environment | −10 °C to +50 °C, relative humidity up to 80 % at +20 °C, no condensation |
| Board dimensions, weight | 161 × 75 × 30 mm, 0.12 kg |

### System limits in the Protegus2 app

The app enforces these maximums:

| Item | Maximum |
|---|---|
| On-board I/O terminals | 10 |
| Zones | 192 |
| Areas | 16 |
| Keypads | 16 |
| RS485 expanders | 32 |
| Wireless devices | 42 (per-type limits for **RF-C8/C9**: see [Receivers and device families](#9117-receivers-and-device-families)) |
| Sensors (temperature, voltage, resistance) | 20 |
| Thermostats | 8 |
| Users | 1000 |
| Supervisors | 8 |
| User groups | 32 |
| Schedules | 64 |
| Scenes | 32 |
| Holidays | 32 |
| Black list entries (phone numbers, emails, RFID cards) | 40 |

### Board and terminals

![Photo of the SP5 board from above. Along the bottom edge, left to right: the 12V −BAT+ battery plug, then the screw terminals + DC − (marked 2,5A, 16V/AC, 16-24V/DC), +BELL−, +AUX−, GRN YEL, A 485 B, IN1 IN2 C IN3 IN4 C IN5 IN6 C IN7 IN8 C IN9 IN10 and AUX + −, with HIN marked above IN8 and FL1 and FL2 above IN9 and IN10. The LAN port is at the bottom right. Along the top edge, left to right: the ANT GSM antenna connector, the USB connector, five LEDs marked SIM, ETH, WIFI, DAT and PWR, the ANT WIFI antenna connector, a push button, and the relay with its NC, C, NO screw terminals. The SIM card holder is on the left.](./sp5-board.webp)

<span style="color: green;">**[to replace: photo of the production board with IO1–IO10 markings]**</span>

| Marked on the board | Purpose |
|---|---|
| + DC − | Power supply input: 16 V AC or 16–24 V DC, 2.5 A |
| 12V −BAT+ | 12 V backup battery (plug-in lead) |
| +BELL− | Siren output. BELL+ is the siren supply, always on. BELL− is switched; its default function is **Siren** and it can be changed, for example to **Remote control** |
| +AUX− | 12 V DC output for external devices, up to 2 A. A second AUX pair is at the right end of the terminal strip |
| GRN, YEL | Keypad data bus |
| A 485 B | RS485 data bus for expanders and wireless receivers |
| IO1–IO10 | Input/output terminals, called **SP5 1 I/O** to **SP5 10 I/O** in the app. Each can be a zone input, a PGM output (open collector), a temperature input (NTC 10K), a voltage input or a resistance input |
| C | Common terminals for IO1–IO10, one after each pair |
| NC, C, NO | Relay contacts, at the top right. The app calls this output **REL**; its function can be changed |

Additional markings on the I/O terminals:

| Terminals | Additional function |
|---|---|
| IO9 (FL1), IO10 (FL2) | 2-wire fire loop. Both can be used at the same time; they work independently |
| IO8 (HIN) | Voltage input up to 30 V; the other terminals measure 0–12 V |

Other parts of the board:

- **ANT GSM** and **ANT WIFI:** connectors for the cellular and WiFi antennas.
- **SIM:** the nano-SIM card holder.
- **LAN:** the Ethernet port.
- **USB:** USB-C connector for configuring the panel and updating its firmware over a cable with the **Protegus2** app (**USB Device Configuration**), in a desktop browser such as Chrome or Edge or in the Android app. The **Dashboard** then shows **Connection: Via USB**. It also works without internet, in Chrome or Edge on a computer (see **Opening the configurator**). <span style="color: green;">**[how to open the USB configuration when online: to confirm]**</span>
- **SIM, ETH, WIFI, DAT, PWR:** LEDs (see [LED indication](#led-indication)).
- **F1 button** next to the relay: turns on the WiFi setup mode, for setting the WiFi network name (SSID). <span style="color: orange;">**[how the setup mode is used, and how to restore the factory settings: to confirm]**</span>

A terminal can have only one function at a time. When you assign a terminal as a zone, it is removed from the output and sensor lists, and the other way round. The exception is resistance measurement: a terminal used as a zone can also be measured as a resistance sensor.

### LED indication

The board has five LEDs along the top edge, marked **SIM**, **ETH**, **WIFI**, **DAT** and **PWR**.

| LED | Indication | Meaning |
|---|---|---|
| **SIM** | Green, blinking | Registering on the mobile network |
| | Green, steady | Connected to the mobile network |
| | Yellow, blinking | Shows the mobile signal strength: 5 blinks – the strongest signal; 3 blinks – sufficient signal |
| **ETH** | Green, blinking | No LAN cable |
| | Green, steady | LAN cable connected |
| **WIFI** | Green, blinking | Connecting to the WiFi network |
| | Green, steady | Connected to the WiFi network |
| | Yellow, blinking | Shows the WiFi signal strength: 5 blinks – the strongest signal; 3 blinks – sufficient signal |
| **DAT** | Green, steady | There are messages in memory waiting to be sent |
| | Yellow, steady | Communication channel trouble; unsent messages in memory |
| | Off | All messages have been sent |
| **PWR** | Green, blinking | The system works without trouble |
| | 1 red blink | SIM card error |
| | 2 red blinks | SIM card PIN code |
| | 3 red blinks | No connection to the mobile network |
| | 4 red blinks | CMS1 problem |
| | 5 red blinks | CMS2 problem |
| | 6 red blinks | No LAN cable |
| | 7 red blinks | WiFi network problem |
| | 8 red blinks | No battery |
| | 9 red blinks | No supply voltage |

## Planning the system

### How the devices connect

- **On-board terminals (IO1–IO10):** wired detectors, sirens, relays and sensors.
- **Keypad bus (GRN, YEL):** up to 16 keypads. Each keypad also gives one zone input.
- **RS485 bus (A, B):** up to 32 devices: input/output expanders and wireless receivers.
- **Wireless:** detectors, sirens, keyfobs, sockets and repeaters through an **RF-S8/S9** (S8/S9 series) or **RF-C8/C9** (C8/C9 series) receiver on the RS485 bus, up to 42 devices.
- **Reporting:** 4G LTE (nano-SIM), LAN and WiFi to monitoring stations and to the **Protegus2** cloud.

### Where zones come from

The panel has up to 192 logical zones. Each zone takes its input from one of these sources:

| Zone source | Number of inputs | Zone types allowed |
|---|---|---|
| On-board terminals IO1–IO10 | 10, or 20 with ATZ | All |
| RS485 expanders (**iO-8**, **iO-LORA**, **iO8-LORA**) | 1 or 8 per expander; ATZ on **iO-8** and **iO8-LORA** doubles them | All on **iO-8** and **iO8-LORA**; **iO-LORA**: NO, NC |
| Keypad inputs | 1 per keypad, up to 16 | Paradox keypads: NO, NC, EOL. FLEXi keypads: NO, NC, EOL, EOL_T |
| Wireless devices | 1 per device, up to 42 | NO, NC, EOL or EOL_T (a learned device gets EOL_T) |
| 2-wire fire loops | IO9, IO10 or both | None to choose: a fixed 2.2 kΩ end-of-line resistor |

### Supported keypads

**FLEXi SK-LED Touch**, **FLEXi SK-LCD Touch**, **FLEXi SK-LCD Button**, **FLEXi SK-LED Button**, and Paradox **K636**, **K10V(H)**, **K32 LED**, **K32+ LED**, **K32LCD+**, **K35**, **TM50** and **TM70**. Paradox keypads don't support area assignment. Although the **Assign area** setting is shown, a Paradox keypad shows the alarms of all areas and all zones (as many as the keypad itself can display) and can control all areas. Area assignment works only on FLEXi keypads. Paradox keypads support only two areas (the **K636** only one), so the alarms and the entry and exit delays of higher areas are not shown, although these areas can still be controlled.

### Supported RS485 modules

**iO-8**, **iO-LORA** and **iO8-LORA** expanders, the **RF-LORA** receiver for the **iO-LORA** and **iO8-LORA** expanders and the **PB-LORA** panic button, **RF-S8/S9** (S8/S9 series) and **RF-C8/C9** (C8/C9 series) wireless receivers, and **T16** and **T16v2**. The panel recognizes connected RS485 modules automatically.

### Power budget

The 12 V AUX output supplies up to 2 A to keypads, expanders, receivers, detectors and sirens. Add up the current of everything connected to AUX and BELL, both in standby and in alarm, and check that it stays below the limit.

The backup battery must keep the system running after a mains failure. EN 50131 requires at least 12 hours for Grade 2 and 60 hours for Grade 3 (30 hours if the mains failure is reported to the monitoring station).

Battery capacity (Ah) ≥ standby current (A) × required hours + alarm current (A) × alarm time (h)

The standby and alarm currents include the panel's own current: up to 70 mA in standby and up to 200 mA for a short time while sending.

A 7 Ah battery is the usual choice; a system with many devices on AUX may need a larger one.

### Choosing the installation site

- Install the panel indoors, in a dry place, within −10 °C to +50 °C and up to 80 % relative humidity.
- Check the cellular signal where the antenna will be before fixing the enclosure.
- Keep the panel and its cables away from mains cables and strong sources of interference.
- Plan the cable routes for the keypad bus and the RS485 bus before mounting. Each bus can be up to 100 m long.

## Installation and wiring

!!! warning
    Make all connections with the power and the backup battery disconnected.

### Recommended order of work

1. Mount the enclosure and fit the panel.
2. Connect the zones, outputs, keypads and RS485 modules.
3. Insert the nano-SIM card and connect the antennas and the LAN cable.
4. Connect the backup battery, then the main power supply.
5. Add the panel to the **Protegus2** app and configure it.
6. Test every zone and the reporting to the monitoring station.

### Connecting detectors

Any of the terminals IO1–IO10 can be a zone input. Set the circuit type of each zone in the app (**Areas and zones → Zones**, column **Type**). With the ATZ types, one terminal carries two zones.

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./zone-no.webp" alt="Normally open (NO) circuit: an NO contact between IOx and C." style="width: 147px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./zone-nc.webp" alt="Normally closed (NC) circuit: an NC contact between IOx and C." style="width: 142px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./zone-eol-no.webp" alt="Normally open with end-of-line resistor (EOL): resistor R1 in parallel with the NO contact, between IOx and C." style="width: 150px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./zone-eol-nc.webp" alt="Normally closed with end-of-line resistor (EOL): the NC contact and resistor R1 in series between IOx and C." style="width: 176px; max-width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./zone-eol-t.webp" alt="Normally closed with end-of-line resistor, tamper and wire fault recognition (EOL_T): from IOx, the NC tamper contact and resistor RT in series; the NC alarm contact and resistor R1 in parallel between RT and C." style="width: 258px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./zone-atz.webp" alt="Two zones on one terminal (ATZ): two detector circuits in series between IOx and C. Detector 1 has an NC contact in parallel with R1; detector 2 has an NC contact in parallel with R2." style="width: 211px; max-width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./zone-atz-t.webp" alt="Two zones on one terminal with tamper and wire fault recognition (ATZ_T): two detector circuits in series between IOx and C. Detector 1: NC tamper contact and RT in series, then an NC contact in parallel with R1. Detector 2: NC tamper contact in series, then an NC contact in parallel with R2." style="width: 407px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./zone-3eol.webp" alt="Triple end-of-line (3EOL): between IOx and C, an NC tamper contact and RT in series with two sections. Alarm: an NC contact in parallel with R1. Anti-masking: an NC contact in parallel with R2." style="width: 359px; max-width: 100%; height: auto;" />
  </figure>
</div>

| Type in the app | Circuit |
|---|---|
| NO | Normally open contact, no resistor |
| NC | Normally closed contact, no resistor |
| EOL | One end-of-line resistor (R1) |
| EOL_T | End-of-line resistor with tamper and wire fault recognition (RT, R1) |
| ATZ | Two zones on one terminal, no tamper recognition (R1, R2) |
| ATZ_T | Two zones on one terminal, with tamper and wire fault recognition (RT, R1, R2) |
| 3EOL | Alarm, anti-masking and tamper on one terminal (RT, R1, R2) |

#### Resistor values

Choose the resistor set in **System options → Wired Zone Resistor Values (EOL Type) → EOL Resistor Configuration**. It applies to all wired zones. When you replace an older panel, choose the set that matches the resistors already installed, and you won't need to change them in the detectors.

| Setting in the app | RT | R1 | R2 |
|---|---|---|---|
| 2k2+2k2+4k7 | 2.2 kΩ | 2.2 kΩ | 4.7 kΩ |
| 1k+1k+2k2 | 1 kΩ | 1 kΩ | 2.2 kΩ |
| 5k6+5k6+3k3 | 5.6 kΩ | 5.6 kΩ | 3.3 kΩ |
| 5k6+3k3+5k6 | 5.6 kΩ | 3.3 kΩ | 5.6 kΩ |
| 3k3+6k8+3k3 | 3.3 kΩ | 6.8 kΩ | 3.3 kΩ |
| 2k2+4k7+8k2 | 2.2 kΩ | 4.7 kΩ | 8.2 kΩ |
| 10k+10k+5k6 | 10 kΩ | 10 kΩ | 5.6 kΩ |
| 4k7+4k7+2k2 | 4.7 kΩ | 4.7 kΩ | 2.2 kΩ |

The setting names list the resistors in the order RT + R1 + R2.

**Tamper activation triggers zone.** When this is on, a tamper alarm on a zone also triggers the zone. Leave it off so that a tamper on a fire zone reports only a trouble and is not reported as a fire.

### Connecting fire detectors

The **"FLEXi" SP5** control panel board has terminals **IO9** and **IO10** for connecting 2-wire fire detector loops. The loop is connected to **AUX+** and **IO9** or **IO10**. A 2.2 kΩ end-of-line resistor must be fitted at the end of the loop. If you use loops with 2-wire fire detectors, turn on **2-wire fire on IO9** (or **2-wire fire on IO10**, or both) in **System options → System Identity & Behavior**.

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./fire-2wire.webp" alt="2-wire fire detectors: AUX+ to the + IN terminal of the first detector on each loop, IO9 and IO10 to the − IN terminals; each detector's OUT terminals go to the next detector's IN terminals, and a 2.2 kΩ end-of-line resistor is fitted after the last detector of each loop. Note: 2-Wire FIRE on IO9, IO10." style="width: 564px; max-width: 100%; height: auto;" />
  </figure>
</div>

With the setting on, the terminal becomes a Fire zone and can't be used for anything else. A zone set to **Fire** gets a response time of 2000 ms.

Wire 4-wire detectors as follows: the alarm contacts to a zone with the **Fire** definition, and the detectors' power through an output with the **Fire sensor reset** definition, which cuts their power to reset them. Choosing **Fire** sets the zone's **CID code** to 110 and **Delay** to 2000 ms. The relay K1 is used to detect a broken cable and removal of a fire detector.

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./fire-4wire.webp" alt="4-wire fire detectors: SP5 AUX+, IOx, C and IO10 wired to the detectors; after the last detector, the contact of relay K1 and the R1 end-of-line resistor are in series between IOx and C, and the K1 coil is powered through the detector line. Note: IOx set as zone (FIRE), IO10 set as PGM (Fire sensor reset)." style="width: 634px; max-width: 100%; height: auto;" />
  </figure>
</div>

2-wire fire detectors can also be connected to a zone through an SM1 module, with IO10 as an output with the **Fire sensor reset** definition (**2-wire fire on IO10** must then be off). The relay K1 is used to detect a broken cable and removal of a fire detector.

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./fire-4wire-sm1-1.webp" alt="2-wire fire detectors with an SM1 module, variant 1: AUX+ to SM1 +12V and the detector + IN; IO10 to SM1 −12V and the relay K1 coil; SM1 R to the detector − IN; the last detector's + OUT to the K1 coil. IOx to SM1 C; SP5 C through the R1 end-of-line resistor and the K1 contact to SM1 NC. Note: IOx set as zone (FIRE), IO10 set as PGM (Fire sensor reset)." style="width: 671px; max-width: 100%; height: auto;" />
  </figure>
</div>

Or:

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./fire-4wire-sm1-2.webp" alt="2-wire fire detectors with an SM1 module, variant 2: as variant 1, but the R1 end-of-line resistor is between SM1 C and NO, and SP5 C goes through the K1 contact to SM1 NO. Note: IOx set as zone (FIRE), IO10 set as PGM (Fire sensor reset)." style="width: 671px; max-width: 100%; height: auto;" />
  </figure>
</div>

### Connecting a siren

Connect the siren between **BELL+** and **BELL−**. The BELL output is supervised: the panel reports **Bell missing** and **BELL+ overcurrent**.

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./siren-indoor.webp" alt="Indoor siren: the red wire to BELL+, the black wire to BELL−." style="width: 353px; max-width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./siren-outdoor-mr100.webp" alt="Outdoor siren MR100: SP5 BELL+ (+12 V) to Vdd, BELL− to S and L, AUX− to GND, C and IO9 to the two SAB tamper terminals. Jumper JPS1 on: RSAB = 0 Ω; JPS1 off: RSAB = 2.2 kΩ." style="width: 579px; max-width: 100%; height: auto;" />
  </figure>
</div>

The diagram shows the connection and settings of the **MR100** outdoor siren. If the control panel will use a different method for monitoring the EOL (factory setting is 2.2 kΩ EOL) of the siren tamper (SAB terminals) circuit, it is necessary to close the JPS1 contacts and connect a resistor of the corresponding rating in series to the tamper circuit. The **24 Hour** zone definition is factory set for IO9 input.

### Connecting outputs

Using an external relay on an I/O terminal (open-collector outputs, up to 0.1 A each), or the relay on the board (**REL**, up to 1 A at 30 V DC or 0.3 A at 125 V AC, resistive load), you can remotely control (turn on/off) various electrical devices. The terminal must be configured as an output (OUT) and must have the definition **Remote control** assigned.

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./outputs-relay-led.webp" alt="Left: an external relay coil between AUX+ and IOx, with NC, C and NO contacts. Right: an LED with a 2.2 kΩ resistor in series between AUX+ and IOx." style="width: 453px; max-width: 100%; height: auto;" />
  </figure>
</div>

### Connecting keypads

Connect keypads in parallel to **AUX+**, **AUX−**, **GRN** and **YEL**. Up to 16 keypads; the bus can be up to 100 m long. Each keypad has one zone input; set its type in **Zones** (Paradox keypads: NO, NC, EOL; FLEXi keypads: NO, NC, EOL, EOL_T).

<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1.5rem 2.5rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./keypad-wiring.webp" alt="Keypad wiring: SP5 AUX+ (+12 V) to RED, AUX− to BLK, GRN to GRN, YEL to YEL; a detector contact between the keypad ZONE terminal and BLK is the keypad zone (NO, NC, EOL). Keypads shown: FLEXi SK-LED Touch, FLEXi SK-LCD Touch, FLEXi SK-LCD Button, FLEXi SK-LED Button, Paradox K636, K10V(H), K32 LED, K32+ LED, K32LCD+, K35, TM50, TM70." style="width: 420px; max-width: 100%; height: auto;" />
  </figure>
</div>

### Connecting RS485 expanders and wireless receivers

Connect RS485 devices in parallel to **AUX+**, **AUX−**, **A** and **B**; the bus can be up to 100 m long. In **Devices & Interfaces → Expanders**, choose **Expanders → Scan for new expanders**: the modules the panel has detected appear in the list. Check the list of modules and their serial numbers. Each module gets its ID automatically, in the order the modules are added; you do not set it. If the scan does not find a module, add it manually by its type and serial number (see **Add manually**).

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0; flex: 0 1 340px;">
    <img src="./rs485-io8.webp" alt="iO-8 expander: SP5 AUX+ (+12 V) to +DC, AUX− to −DC, 485 A to A, 485 B to B." style="width: 254px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>iO-8 expander.</strong> Adds 8 I/O terminals; each can be a zone or an output. With the ATZ types, one terminal carries two zones. Set up its terminals in <strong>Terminals</strong>.</div>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0; flex: 0 1 340px;">
    <img src="./rs485-t16.webp" alt="T16 module: SP5 AUX+ (+12 V) to +DC, AUX− to −DC, 485 A to A 485, 485 B to B 485." style="width: 254px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>T16 radio transmitter.</strong> Sends the panel's event messages to the monitoring station (CMS) over TRIKDIS radio networks (VHF or UHF).</div>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0; flex: 0 1 340px;">
    <img src="./rs485-rf-s8.webp" alt="RF-S8/S9 wireless receiver: SP5 AUX+ (+12 V) to +DC, AUX− to −DC, 485 A to A 485, 485 B to B 485." style="width: 335px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>RF-S8/S9 wireless receiver.</strong> For S8/S9 series wireless devices: detectors, sirens, keyfobs, sockets and repeaters (see <a href="#911-wireless">Wireless</a>). With it connected, the <strong>Wireless</strong> page works, for up to 42 devices.</div>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0; flex: 0 1 340px;">
    <img src="./rs485-rf-c.webp" alt="RF-C8/C9 wireless receiver: SP5 AUX+ (+12 V) to +DC, AUX− to −DC, 485 A to A RS485, 485 B to B RS485." style="width: 335px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>RF-C8/C9 wireless receiver.</strong> For C8/C9 series wireless devices: detectors, sirens, keyfobs, sockets and repeaters (see <a href="#911-wireless">Wireless</a>). With it connected, the <strong>Wireless</strong> page works, for up to 42 devices. </div>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0; flex: 0 1 340px;">
    <img src="./rs485-rf-lora.webp" alt="RF-LORA receiver: SP5 AUX+ (+12 V) to +DC, AUX− to −DC, 485 A to A 485, 485 B to B 485." style="width: 326px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>RF-LORA receiver.</strong> Connects the panel by radio to the <strong>iO-LORA</strong> and <strong>iO8-LORA</strong> expanders and the <strong>PB-LORA</strong> panic button.</div>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2rem; margin: 1.5rem 0;">
  <figure style="margin: 0;">
    <img src="./lora-expanders.webp" alt="LORA expanders: the RF-LORA receiver is wired to the SP5 RS485 bus (AUX+, AUX−, 485 A, 485 B) and connects wirelessly, up to 5000 m, to the iO-LORA expander (1*, own 12 V DC supply), the iO8-LORA expander (2*, own 12–26 V supply) and so on up to PB-LORA (8*)." style="width: 676px; max-width: 100%; height: auto;" />
  </figure>
  <div style="flex: 1 1 240px;"><strong>LORA expanders.</strong> The <strong>RF-LORA</strong> receiver on the RS485 bus communicates wirelessly with the expanders, up to 5000 m away. Each expander needs its own power supply: 12 V DC for <strong>iO-LORA</strong>, 12–26 V for <strong>iO8-LORA</strong>. The <strong>PB-LORA</strong> panic button also connects through <strong>RF-LORA</strong> and runs on a 3 V CR123A battery.</div>
</div>

### Connecting temperature, voltage and resistance sensors

Any terminal IO1–IO10 can be used as a measuring input instead of a zone or an output (a resistance sensor can also measure a terminal that is a zone). Each terminal measures one value: **temperature**, **voltage** or **resistance**. The panel shows the measured value in the **Protegus2** app and raises an alarm when it goes below **Min** or above **Max** (set in **Devices & Interfaces → Sensors**). Up to 20 sensors can be used.

**Temperature measurement.** The panel measures temperature with an NTC 10K thermistor. Connect the thermistor between the IO terminal and **C**. In **Terminals**, choose **Assign function → Assign temperature input**, then enter the sensor's **B Constant** (usually 3950) and **NTC R0** (10000 for a 10K sensor). The reading is shown in °C, K or °F.

<div style="margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./sensor-temperature.webp" alt="Temperature measurement: an NTC thermistor between IOx and C." style="width: 192px; max-width: 100%; height: auto;" />
  </figure>
</div>

**Voltage measurement.** The panel measures an external DC voltage: 0–12 V on IO1–IO10, up to 30 V on IO8 (marked HIN). Connect the + of the measured equipment to the IO terminal and its − to **C**. In **Terminals**, choose **Assign function → Assign voltage input**. The reading is shown in volts (V).

<div style="margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./sensor-voltage.webp" alt="Voltage measurement: IOx to +U and C to −U of the equipment whose voltage is measured." style="width: 401px; max-width: 100%; height: auto;" />
  </figure>
</div>

**Resistance measurement.** The panel measures the resistance of an external element connected between the IO terminal and **C**. In **Devices & Interfaces → Sensors**, tap **+ Add**, choose **Type: Resistance** and select the terminal. The reading is shown in ohms (Ω).

<div style="margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./sensor-resistance.webp" alt="Resistance measurement: the resistor R between IOx and C." style="width: 192px; max-width: 100%; height: auto;" />
  </figure>
</div>

### SIM card, antennas and LAN

Insert an activated nano-SIM card with the PIN code disabled, or enter the PIN in **Communication → Networks → SIM**. Connect the cellular antenna to **ANT GSM** and the WiFi antenna to **ANT WIFI**, at the top edge of the board, and, if used, the LAN cable.

## First power-up and adding the panel to Protegus2

### Turning on the panel

Connect the backup battery, then switch on the main power supply.

After power-up, check the **SIM** LED: 3 or more yellow blinks mean the mobile signal is sufficient, 5 blinks is the strongest signal. See [LED indication](#led-indication) for what all the LEDs show.

### Adding the panel to Protegus2

1.  Open the **Protegus2** app and sign in with your installer account.
2.  Tap **Add new system** and enter the panel's **Unique ID/IMEI** (on the packaging sticker), or scan its QR code.
3.  Follow the steps to name the system and finish.

### Opening the configurator

1.  Open the system and go to **Settings → Advanced settings**.
2.  The first time, the app shows **Proceed with Caution**. Tap **Accept the risk and continue**.

    <img src="./protegus-app/sp5-advanced-intro-phone.webp" alt="Protegus2 app, Advanced settings warning page with the 'Accept the risk and continue' button." class="trik-mob-img" style="width: 450px; max-width: 100%; border: 1px solid #000;" />

3.  In a desktop browser the configurator reads the panel's settings by itself and opens the **Dashboard**. On a phone, tap **Read**.

    <img src="./protegus-app/sp5-menu-phone.webp" alt="Protegus2 app, SP5 configurator menu on a phone: the panel name SP5_1E7LWB.0, Write and Read buttons, Programming mode: Full access, and the menu items System options, Communication, Areas and zones, Terminals, Devices &amp; Interfaces, Users, System events, Automation and Diagnostics." class="trik-mob-img" style="width: 450px; max-width: 100%; border: 1px solid #000;" />

4.  Change the settings, then tap **Write** to save them to the panel.
5.  To close the panel in a desktop browser, click **Disconnect from module** at the top of the menu. If there are unsaved changes, the app asks **Leave configuration?**: **Write and leave**, or leave without saving.

**Without internet.** In Chrome or Edge on a computer where the Protegus2 web app has been opened online before, the app opens **Offline Mode – Local Access Only**. Click **Programming mode** (**Connect USB to module**), then **USB Device Configuration**, and choose the panel. Only configuration over USB works offline: configuration over the cloud, firmware updates and **Help** don't. This doesn't work on phones or in the Android app.

Every page of the configurator is described in [Settings in the **Protegus2** app](#settings-in-the-protegus2-app).

### If the panel does not connect

The **Dashboard → Connectivity** card shows the state of each connection.

| What you see | What to check |
|---|---|
| SIM: no SIM card | The nano-SIM is inserted the right way and is activated |
| SIM: PIN error | Disable the SIM PIN, or enter it in **Communication → Networks → SIM** |
| SIM: cannot register on the network | Signal strength and antenna; operator coverage |
| SIM: no mobile data | The APN in **Communication → Networks → SIM**; the data plan |
| LAN: no cable | The LAN cable and the switch port |
| LAN: DHCP problem | DHCP on the router, or set a static IP address |
| LAN: DNS problem | The DNS servers in the LAN settings |
| WiFi: not connected | SSID and password in **Communication → Networks → WiFi**; 2.4 GHz network |

## Common tasks

Each task below is a complete procedure in the **Protegus2** app. Do the tasks you need in this order: the first one on every new system, then the others as the site requires. All settings are saved to the panel only when you tap **Write**. Every setting mentioned is explained in [Settings in the **Protegus2** app](#settings-in-the-protegus2-app).

### First start-up: settings to change on every new system

Do this first, before you add zones and users.

1.  Open the configurator (see [Opening the configurator](#opening-the-configurator)).
2.  In **System options → Access & Permissions**, change the **Full access**, **Limited access** and **SMS programming** codes. Give the **Limited access** code to installers and set what it allows with the **Limited access permissions**.
3.  In **System options → System Identity & Behavior**, enter the **Account ID** you got from the monitoring station and an **Object Name**. The Object Name starts every SMS the panel sends.
4.  In **System options → Wired Zone Resistor Values (EOL Type)**, choose the **EOL Resistor Configuration** that matches the resistors in the detectors (see [Resistor values](#resistor-values)).
5.  In **Time Settings**, set the **Time zone**, **Daylight saving time** and the **Time synchronization** sources, or press **Set from PC**.
6.  Tap **Write**.

**Factory settings:** Account ID 0001; **Full access**, **SMS programming** and cloud access codes 123456; **Limited access** code 654321; the first user's keypad code 1234. <span style="color: orange;">The panel has no factory reset, so change these codes and keep the new ones.</span>

### Reporting to a monitoring station (CMS)

**You need:** the receiver's address and port, its protocol, the encryption key and the object's account number, all from the monitoring station.

1.  In **System options**, check the **Account ID**.
2.  In **Communication → Networks → Reporting to CMS**, choose the connection for **Main path** (SIM, WiFi or Ethernet), then turn on **Back up** and choose its connection. If you use the SIM, enter its **APN** (and **SIM PIN**, if the card asks for one) in **SIM**.
3.  In **Communication → CMS Reporting**, turn on **Primary channel** and set:
    - **Communication method:** Network.
    - **Communication type:** TCP/IP or UDP/IP, as the receiver requires.
    - **Domain or IP** and **Port** of the receiver.
    - **Protocol**: the one the receiver uses. For **SIA DC-09_2012** or **SIA DC-09_2007**, also choose the **Message format** (CID or SIA).
    - **Encryption key**. For SIA DC-09 and TL150, turn on the switch at the left of the key box to encrypt the reports, and tick **HEX** if you got a 32-digit hexadecimal key.

    <img src="./protegus-app/sp5-popup-cms-sia.webp" alt="Protegus2 app, SP5 Primary channel card: Primary channel on, Communication method Network (SMS is the other choice), Communication type TCP/IP, Domain or IP receiver.example.com, Port 55555, Protocol SIA DC-09_2012, Message format CID, Encryption key switched on with a masked key and HEX ticked, and a Backup channel link." class="trik-popup-img" style="border: 1px solid #000;" />

4.  In **Receiver**, enter the **Number** and **Line**, if the monitoring station uses them.
5.  For a backup receiver, open **Backup channel**, turn on **Enable backup channel** and set it the same way. To send the reports by SMS when the network fails, turn on **Enable fallback SMS channel** and enter the station's **Phone number**.
6.  To report to a second monitoring station at the same time, set up the **Parallel channel** the same way.
7.  Under **Testing**, turn on **Periodic test** and set the **Test period** the station expects.
8.  Tap **Write**.

**Check:** the **Dashboard → Connectivity** status of the path you chose shows **CMS** or **Active**. Trigger a zone and ask the station to confirm the event and its account number.

### Adding wired zones

1.  Wire the detectors to IO1–IO10 or to an **iO-8** / **iO8-LORA** expander (see [Connecting detectors](#connecting-detectors)).
2.  If you use an expander, connect it to the RS485 bus, then in **Devices & Interfaces → Expanders** choose **Expanders → Scan for new expanders**. Its inputs then appear as terminals, for example **RS485 Garage iO-8, 1 I/O**. If the scan does not find the module, choose **Expanders → Add manually** and enter its **Device type**, **Serial number** and **Name**.

    <img src="./protegus-app/sp5-popup-expander-add.webp" alt="Protegus2 app, SP5 Add manually popup, with a note to use it only when the automatic scan does not find the module: Device type iO8 expander, Serial number 0C2D3E, Name Hall iO8, and the Cancel and Add expander buttons." class="trik-popup-img" style="border: 1px solid #000;" />

3.  In **Areas and zones → Areas (Partitions)**, tap **+ Add areas** and tick the areas you need. Set their **Entry delay**, **Exit delay** and **Bell time** in the area popup.
4.  In **Areas and zones → Zones**, tap **+ Add**, then:

    <img src="./protegus-app/sp5-zones-add-desktop-content.webp" alt="Protegus2 app, SP5 Zones page in a desktop browser, with the side menu on the left open at Areas and zones → Zones, and the + Add button outlined in red." style="border: 1px solid #000;" />

    - enter the zone's **Name**;
    - choose the terminal in **Assign terminal**;
    - choose the area in **Assign area**;
    - choose the **Definition**, for example **Delay** for the entrance door, **Interior** for motion detectors, **Instant** for windows;
    - choose the **Type** (circuit) that matches the wiring.

    <img src="./protegus-app/sp5-popup-zone-edit.webp" alt="Protegus2 app, SP5 zone popup Front door properties: Name Front door, Assign terminal SP5 1 I/O, Assign area Home, Definition Delay, Type EOL, Delay 400 ms, Intelli zone off, Inactivity time 0. Under Zone Behavior: Chime (Entry alert) and Can be bypassed on, Auto bypass on arm (force arm) and Violation reminder off, CID code 134, Report on with CMS and Protegus2 ticked. Reset I/O terminal, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

5.  For two detectors on one terminal, use the arrow next to **+ Add** and choose **Add ATZ zone**.

    <img src="./protegus-app/sp5-zones-add-menu-desktop-content.webp" alt="Protegus2 app, SP5 Zones page in a desktop browser, with the side menu on the left open at Areas and zones → Zones: the arrow next to the + Add button is clicked and its menu is open, showing Add ATZ zone and Add multiple zones. The arrow and Add ATZ zone are outlined in red." style="border: 1px solid #000;" />

    <img src="./protegus-app/sp5-popup-zone-atz.webp" alt="Protegus2 app, SP5 ATZ Zone properties popup, which sets up two zones on one terminal: Assign terminal SP5 6 I/O, Type ATZ. Zone A (Zone 9) Office door and Zone B (Zone 10) Office PIR, both in area Home with Definition Instant, Delay 400 and Inactivity time 0, each with its own Zone Behavior link. Reset I/O terminal, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

6.  To create many zones with the same settings, use **Add multiple zones**.
7.  Tap **Write**.

**Check:** on **Zones**, each zone shows **OK**. Open the detector or walk past it: the status changes to **Violated**, then back to **OK**.

### Adding keypads

1.  Connect the keypads to AUX and the keypad bus (GRN, YEL) (see [Connecting keypads](#connecting-keypads)).
2.  In **Devices & Interfaces → Keypads**, tap **Scan for new keypads**.

    <img src="./protegus-app/sp5-keypads-scan-desktop-content.webp" alt="Protegus2 app, SP5 Keypads page in a desktop browser, with the side menu on the left open at Devices &amp; Interfaces → Keypads, and the Scan for new keypads button outlined in red." style="border: 1px solid #000;" />

3.  For each keypad, choose the areas it controls in **Assign area**. Keypads with a serial number starting 51 or 1E control up to 2 areas. Paradox keypads ignore **Assign area** and show only 2 areas, the **K636** only 1 (see [Supported keypads](#supported-keypads)).
4.  Optionally, tap **Edit** to name the keypad and assign outputs to its utility keys.

    <img src="./protegus-app/sp5-popup-keypad-edit.webp" alt="Protegus2 app, SP5 keypad popup Hall keypad, serial 52A1C3F0: Name Hall keypad, Assign area Home and Garage, and Utility key outputs K1 to K6, all Not assigned, with the note that each utility key can trigger one PGM output and only outputs of type Remote control can be assigned." class="trik-popup-img" style="border: 1px solid #000;" />

5.  Under **Global Keypad Parameters**, choose 4- or 6-digit user codes (**6-digit user code**), the lockout after wrong codes, the duress code type and the emergency key alarms.
6.  To use the keypad's own zone input, add a zone on the terminal **Keypad *n* IN** (Paradox keypads: NO, NC, EOL; FLEXi keypads: NO, NC, EOL, EOL_T).
7.  Tap **Write**.

**Check:** each keypad shows **Online**.

### Adding wireless devices

1.  Connect the wireless receiver (**RF-S8/S9** for S8/S9 series devices or **RF-C8/C9** for C8/C9 series devices) to AUX and the RS485 bus.
2.  In **Devices & Interfaces → Expanders**, choose **Expanders → Scan for new expanders**. The receiver must appear in the list.

    <img src="./protegus-app/sp5-expanders-scan-desktop-content.webp" alt="Protegus2 app, SP5 Expanders page in a desktop browser, with the side menu on the left open at Devices &amp; Interfaces → Expanders. The Expanders button menu is open with Scan for new expanders and Add manually; the Expanders button, Scan for new expanders and the wireless receiver row (RF-S8, Wireless receiver, serial 1B7C40, Online) are outlined in red." style="border: 1px solid #000;" />

3.  In **Devices & Interfaces → Wireless**, tap the gear button and set **Sensor lost after**: how long a silent device is reported as lost.

    <img src="./protegus-app/sp5-wireless-gear-desktop-content.webp" alt="Protegus2 app, SP5 Wireless devices page in a desktop browser, with the side menu on the left open at Devices &amp; Interfaces → Wireless, and the gear button next to Scan for new devices outlined in red. Below the device list, the Wireless settings popup that the gear button opens: Sensor lost after 60 min, with the note that a wireless sensor that has sent no signal for this long is treated as lost, and that whether a lost sensor blocks arming is set in System options under Arming Restrictions; Cancel and Save buttons." style="border: 1px solid #000;" />

4.  Disarm all areas and clear any faults. Tap **Scan for new devices**.

    <img src="./protegus-app/sp5-wireless-scan-desktop-content.webp" alt="Protegus2 app, SP5 Wireless devices page in a desktop browser, with the side menu on the left open at Devices &amp; Interfaces → Wireless, and the Scan for new devices button outlined in red." style="border: 1px solid #000;" />

5.  Put the device into pairing mode, as its own instructions describe. The device appears in the list marked **NEW**. Repeat for the other devices. When the scan ends, the app lists the paired devices as **Not Configured**; tap **Done**.

    <img src="./protegus-app/sp5-popup-wireless-scan.webp" alt="Protegus2 app, SP5 popup Scan Complete: 1 New Device(s) Added, listing Smart Door/Window sensor, SN 2712847390, marked Not Configured, with a Done button." class="trik-popup-img" style="border: 1px solid #000;" />

6.  Tap a new device and set its zone **Name**, **Assign area** and **Definition**. The app gives detectors a free zone with the **24 Hour** definition, so change it to what the device protects.

    <img src="./protegus-app/sp5-popup-wireless-config.webp" alt="Protegus2 app, SP5 wireless device Configuration popup for Smart Door/Window sensor, serial 2712847361, signal 86 %, 3.1 V: Name Terrace door, Assign area Home, Definition Delay, Delay 400 ms, a Zone Behavior link, and Delete Sensor, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

7.  For a keyfob, choose its area and **Assigned user**, and what keys 3 and 4 do.
8.  Tap **Write**.

**Check:** each device shows **Online**, with its signal (**RSSI, %**) and battery voltage.


### Adding users, codes and cards

1.  In **Users → User list**, tap **+ Add user**.

    <img src="./protegus-app/sp5-users-add-desktop-content.webp" alt="Protegus2 app, SP5 User list page in a desktop browser, with the side menu on the left open at Users → User list, and the + Add user button outlined in red." style="border: 1px solid #000;" />

2.  On the **General** tab, enter the **Name** and, as needed:
    - **Phone number** for SMS and call control;
    - **Email** for the **Protegus2** app;
    - **Keypad code** for keypads;
    - **RFID / Card number** for a card or tag **[no card reader works with firmware 1.00 yet: keep this line?]**.

    <img src="./protegus-app/sp5-popup-user-general.webp" alt="Protegus2 app, SP5 Edit user: Sample user 1 popup on the General tab, with the Active switch on and the tabs General, Permissions, Groups, Validity and Call and SMS. System profile Standard - Regular user, Name Sample user 1, User number 2 (auto-assigned) with a Change number link, Phone number +447700900002, an empty Email, a masked Keypad code and RFID / Card number 4A3B2C1D." class="trik-popup-img" style="border: 1px solid #000;" />

3.  Keep the **System profile** at **Standard** for ordinary users. Make a user **Supervisor** only if they need SMS and call control of the system and user management (up to 8).
4.  On the **Permissions** tab, turn on **Allow arm** and **Allow disarm** and choose the **Assigned areas**. To let the user open doors or gates, turn on **Allow control** and choose the outputs.

    <img src="./protegus-app/sp5-popup-user-permissions.webp" alt="Protegus2 app, SP5 Edit user: Sample user 1 popup on the Permissions tab. Areas: Allow arm and Allow disarm on, assigned area Home. Outputs: Allow control on, assigned output Garage gate." class="trik-popup-img" style="border: 1px solid #000;" />

5.  For a temporary user, such as a cleaner, turn on **Limit access to a time period** on the **Validity** tab.
6.  Tap **Save**, then **Write**.

For many users with the same rights, create a group in **Users → Groups** and assign users to it: the group's permissions then apply instead of the individual ones.

**Check:** the user appears in the list with status **Active** and the right **Credentials** (Code, RFID, App).

### Controlling a door lock with the relay

The relay on the board (contacts **NC**, **C**, **NO**; **REL** in the app) can drive a door lock.

1.  Connect the lock's supply through the relay contacts: **C** and **NO** for a lock that opens when powered, **C** and **NC** for a lock that holds while powered. The lock may draw up to 1 A at 30 V DC; for a larger lock, switch it through an external relay.
2.  In **Terminals**, open **Output settings** on **REL** (or **Assign function → Assign PGM output** if it is free).
3.  Set **Definition** to **Remote control**, **Type** to **Pulse** and a **Pulse time**, for example 3 seconds.
4.  Give the users who may open the door the right: **Permissions** tab → **Allow control** → choose this output.
5.  Tap **Write**.

The door can then be opened from the **Protegus2** app and from a keypad utility key (see **Keypads**).

<span style="color: red;">The panel has no access control functions yet: Wiegand readers don't work in firmware 1.00.</span>

### Controlling a gate or lights from Protegus2 and by phone call

1.  Connect the device to a free I/O terminal (through an external relay; I/O outputs give up to 0.1 A) or to the relay contacts (**REL**, up to 1 A at 30 V DC). Switch mains-powered lights through an external relay or contactor.
2.  In **Terminals**, open **Assign function → Assign PGM output** on that terminal.

    <img src="./protegus-app/sp5-popup-terminal-assign.webp" alt="Protegus2 app, SP5 Assign terminal function popup for SP5 6 I/O with two choices: Zone input, which makes the terminal a detector input, with an Assign zone input button, and PGM output, which drives a relay lock, gate motor or light, with an Assign PGM output button. A More functions link is below them." class="trik-popup-img" style="border: 1px solid #000;" />

3.  Set **Definition** to **Remote control**. Choose **Type**: **Pulse** for a gate (one press opens or closes it) or **Level** for lights (on until switched off).

    <img src="./protegus-app/sp5-popup-output-remote.webp" alt="Protegus2 app, SP5 output popup Garage gate properties: Name Garage gate, Definition Remote control, Type Pulse, Pulse time 3, Need code in Keypad off, Report on with Protegus2 ticked and CMS not ticked, and Reset I/O terminal, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

4.  Give the users the right to control it: **Permissions** tab → **Allow control**.
5.  To open the gate by calling the panel, enter the user's **Phone number** and choose the output in **Call and SMS → Automatic control targets**.

    <img src="./protegus-app/sp5-popup-user-sms.webp" alt="Protegus2 app, SP5 Edit user: Sample user 1 popup on the Call and SMS tab. Dial / call control: Automatic control targets Garage gate, with a note that control by call needs the user's phone number and that with no target chosen the panel waits for a DTMF code. Notifications: Command replies (ACK) on, Greeting SMS on new user off." class="trik-popup-img" style="border: 1px solid #000;" />

6.  Tap **Write**.

**Check:** the output appears on the system's main screen in the **Protegus2** app and switches when you tap it.

### Setting up a fire zone

1.  Wire the 2-wire smoke detectors to IO9, IO10 or both (see [Connecting fire detectors](#connecting-fire-detectors)).
2.  In **System options → System Identity & Behavior**, turn on **2-wire fire on IO9**, **2-wire fire on IO10** or both.
3.  In **Zones**, add a zone on the terminal **SP5 9 I/O - 2-wire fire zone** (or IO10). For a 2-wire fire loop the popup shows only **Name**, **Assign terminal** and **Assign area**; the panel handles the rest.
4.  In **System options → Arming Restrictions**, decide whether **Fire Loop Trouble** blocks arming.
5.  Tap **Write**.

### Temperature sensor and thermostat

1.  Connect an NTC 10K sensor between a free I/O terminal and a **C** terminal.
2.  In **Terminals**, open **Assign function** on that terminal and choose **Assign temperature input** (under **More functions** when the zone and output functions are offered too).
3.  In the sensor popup, enter the **Name**, the sensor's **B Constant** (usually 3950) and **NTC R0** (10000 for a 10K sensor). If needed, choose **Temperature units** and set a **Value offset**.
4.  For an alarm on temperature, set the **Value** under **Min** and **Max** and turn on **Notify when below** and **Notify when above**.

    <img src="./protegus-app/sp5-popup-sensor-ntc.webp" alt="Protegus2 app, SP5 Sensor popup: Type Temperature (Voltage and Resistance are the other choices), Name Living room temperature, Terminal Temperature (zone) - IN 9, Assign thermostat Living room heating. Min: Value 5 °C, Notify when below on. Max: Value 30 °C, Notify when above on. Delay 60 min, B Constant 3950, NTC R0 10000. Reset sensor, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

5.  For heating or cooling, create an output with the **Remote control** or **Thermostat** definition for the heater, then in **Devices & Interfaces → Thermostats** tap **+ Add**: choose the sensor in **When**, the temperature, the **Mode** (**Heating** or **Cooling**) and the **Output**.

    <img src="./protegus-app/sp5-popup-thermostat.webp" alt="Protegus2 app, SP5 Thermostat popup, switched on: Name Living room heating. IF: when Living room temperature is below 21.5. THEN HEATING: Mode Heating, Output Heating. Remove thermostat, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

6.  Tap **Write**.

**Check:** the sensor's **Live Reading** shows a plausible temperature.

### Stay and Sleep arming and entry delays

1.  In **Areas (Partitions)**, open the area and set **Entry delay 1** (main entrance), **Entry delay 2** (a second entrance), and **Exit delay**.
2.  For zones that should stay active while people are inside, use the **Instant**, **Delay** or **24 Hour** definitions. For zones that should be off in Stay mode, use **Interior Stay** or **Instant Stay**.
3.  Under **Advanced**, set **Arm mode if no exit**: if nobody leaves during the exit delay, the area arms in **Stay** or **Sleep** instead of away.

    <img src="./protegus-app/sp5-popup-area-edit.webp" alt="Protegus2 app, SP5 area popup Home properties | Area 1: Number 1, Area name Home, ten assigned zones from Front door to Boiler room leak, Entry delay 1 30, Entry delay 2 15, Exit delay 45, Tamper action Alarm when armed, Keyswitch mode Level, Bell time 180. Under Advanced: Re-ARM on, Intellizone delay 20, Auto-arm and Squawk off, Arm mode if no exit Stay, Conditional arming Not assigned. Remove area, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

4.  Optionally turn on **Re-ARM** (after a disarm, arms the area again when the entry delay has passed, if no zone was violated) or **Auto-arm** (arms the area after the **Auto-arm time**, whatever the state of its zones).
5.  Tap **Write**.

### SMS messages to users

1.  Make the user a **Supervisor** (**General** tab) and enter their **Phone number**. Only supervisors receive event SMS (up to 8).
2.  On the **SMS reporting** tab, choose **Notify about** (all events, events only or restores only) and which zones, outputs and system events to send.
3.  On the **Call and SMS** tab, turn on **Command replies (ACK)** to confirm commands by SMS, and **Greeting SMS on new user** if wanted.
4.  In **System events → SMS texts**, check the words used in the messages. Each SMS starts with the **Object Name**.
5.  To block a phone number, email or card, add it in **Users → Black list**.
6.  Tap **Write**.

**Check:** trigger a zone and confirm the supervisor gets the SMS.

## Commissioning and handover

- Trigger every zone and check its zone number and event code at the monitoring station.
- Check the tamper of every detector, keypad and the enclosure.
- Disconnect the mains and check that **AC fault** is reported and the system keeps running on the battery.
- Send a test report and check the periodic test interval.
- Show the user how to arm and disarm, and add them to the system in the **Protegus2** app.

## Maintenance

**Firmware updates.** When newer firmware is available, **Dashboard → Panel info** shows **Update to** and the version. Click it, then **Start update**. The update works over the cloud and over USB, and you must be signed in to Protegus2. The **Firmware Update** window shows each step: downloading, checking, writing the firmware and restarting the panel. Don't power off the panel or close the window until it finishes; configuration changes not yet written are lost. After an update over USB, if the panel doesn't reconnect by itself, click **Select device** and choose it again. When the update is done, the app offers to read the configuration from the panel.

<span style="color: orange;">The panel has no factory reset. Its factory codes are listed under **First start-up** in [Common tasks](#common-tasks).</span>

<span style="color: red;">If the access codes are lost, access will be restored from the **Protegus2** app. **[this function is not in the app yet]**</span>

!!! question "To confirm"
    <span style="color: red;">The recommended battery replacement interval.</span>

## Troubleshooting

| What you see | Likely cause | What to do |
|---|---|---|
| Keypad zone does not work with EOL_T, ATZ, ATZ_T or 3EOL | Paradox keypads: NO, NC, EOL; FLEXi keypads: NO, NC, EOL, EOL_T | Change the zone type |
| A tamper on a fire zone is reported as a fire | **Tamper activation triggers zone** is on | Turn off **Tamper activation triggers zone** in **System options** |
| A terminal can't be assigned to a zone | It is already used as an output or a sensor | Remove it from **Terminals** or **Sensors** first |
| The CMS receives no events | Channel, protocol, account number or encryption key | Check **Communication → CMS Reporting**, then the connection |
| Changes are not saved | The settings were not written | Tap **Write** after changing settings |

## Settings in the Protegus2 app

This section describes every page of the **SP5** configurator in the **Protegus2** app, in the order of its menu. How to open it, read the settings and save them with **Write** is described in [Opening the configurator](#opening-the-configurator). Depending on your access level, pages and fields you are not allowed to change are hidden or read-only.



!!! note
    In number boxes, a value above the maximum is changed to the maximum when you leave the box, and a value below the minimum (or an empty box) to the minimum. On a phone, lists are shown as cards: use **Edit** to change an item.

### Dashboard

The Dashboard shows the panel's identity, owner and connection state at a glance. It is available in the desktop view only. You can drag the cards into a different order, and the browser remembers it.

<img src="./protegus-app/sp5-dashboard-desktop-content.webp" alt="Protegus2 app, SP5 configurator in a desktop browser with the menu on the left, ending with Automation and Diagnostics, and the Dashboard open. Panel info card: Programming mode, Connection Via Protegus2 cloud, Last configured 2026-10-06 12:30, Unique ID/IMEI, Serial number 000123, Firmware 1.00 Latest, Bootloader 1.00. System information card: Account ID 1234, Address Sample street 1, Owner Sample Owner, a phone number and an e-mail address. Connectivity card with an Edit link: LAN Active, SIM Standby with 80 % signal, WiFi Disabled." style="border: 1px solid #000;" />

#### Panel info

| Field | Shows |
|---|---|
| Programming mode | That the configurator is connected to the panel in programming mode. |
| Connection | How the app reaches the panel: **Via Protegus2 cloud** or **Via USB**. |
| Last configured | The date and time of the last **Write**. Shown when you are signed in to Protegus2 and the panel holds this time. |
| Unique ID/IMEI | The panel's Unique ID. Click it to copy it. |
| Serial number | The panel's serial number. |
| Firmware | The firmware version, with **Latest** when it is up to date or, when a newer one is available, **Update to** and its version, which starts the update (see **Maintenance**). |
| Bootloader | The bootloader version, if the panel reports one. |

#### System information

| Field | Shows |
|---|---|
| Account ID | The CMS account number, as set in **System options**. **N/A** if it is empty. |
| Address | The system's address in Protegus2. |
| Owner | The first owner's name. |
| Phone number | The first owner's phone number. |
| E-mail address | The first owner's e-mail address. |

**Address**, **Owner**, **Phone number** and **E-mail address** appear only when the system has been added to Protegus2. Otherwise the card shows **This system is not added to Protegus2.** Without internet it shows **No internet connection. System information is unavailable.**

#### Connectivity

| Field | Shows |
|---|---|
| LAN | The status of the LAN connection. |
| SIM | The status of the cellular connection and its signal strength in %. |
| WiFi | The status of the WiFi connection and its signal strength in %. |
| Edit | Opens **Communication → Networks**. |

The status is read from the panel when you open the Dashboard or the Networks page. The same status values are used on both pages:

| Status | Meaning |
|---|---|
| Disabled | The connection is switched off in the settings. |
| Fault | The connection is not working. The **Fault** column on the Networks page says why. |
| Active | Working, and carrying reports to both Protegus2 and the CMS. |
| CMS | Working, and carrying reports to the CMS. |
| Cloud | Working, and carrying reports to Protegus2. |
| Standby | Working, but not carrying reports at the moment. |
| N/A | The status could not be read. |

### System options

System options holds the panel's identity and general behavior, the access codes, the clock and the troubles that block arming. On desktop the page heading reads **System Options**.

<img src="./protegus-app/sp5-systemoptions-desktop-content.webp" alt="Protegus2 app, SP5 System Options page in a desktop browser, with four cards. System Identity &amp; Behavior: Account ID 1234, Object Name Sample system, Clear buffer events after reboot and the two 2-wire fire switches off, Power failure delay 300, Call attempts to user 3, Text encoding English, Hang-up call after 30, Prevent event flooding on with 3 repeats within 30 s and resume after 30 min, EOL Resistor Configuration 2k2+2k2+4k7, Tamper activation triggers zone off. Access &amp; Permissions: masked Full access, Limited access and SMS programming codes, Account ID permission on, and the other Limited access permissions, Automation included, set to Read/Write. Time Settings: Time zone UTC +02:00, Time synchronization SIM and LAN, Daylight saving time on, NTP server pool.ntp.org, Periodic time update on with Update interval 10 h, Panel current time 2026-10-07 12:00:00 and a Set from PC button. Arming Restrictions: 13 trouble switches, some on." style="border: 1px solid #000;" />

#### System Identity & Behavior

| Setting | What it does | Values |
|---|---|---|
| Account ID | The object's account number at the monitoring station (CMS). For **Limited access** it is read-only unless the **Account ID** permission is on. | up to 6 characters |
| Object Name | The system's name. Every SMS from the panel starts with it. | up to 31 characters |
| Clear buffer events after reboot | When the panel restarts, it deletes the events in its buffer that have not been sent yet. | on / off |
| 2-wire fire on IO9 | Turns terminal IO9 into a 2-wire fire loop input. IO9 can then only be a zone and is listed as **SP5 9 I/O - 2-wire fire zone**. The loop uses a fixed 2.2 kΩ end-of-line resistor, so the zone type can't be chosen. A zone already on IO9 stays on it; if it was an ATZ pair, the second ATZ zone is released. An output or sensor on IO9 stays assigned: remove it before you turn this on. | on / off |
| 2-wire fire on IO10 | The same for terminal IO10 (**SP5 10 I/O - 2-wire fire zone**). Set independently of IO9. With **Limited access**, neither can be changed while a zone is on the terminal unless **Areas and zones** and **Terminals** are both **Read/Write**. | on / off |
| Power failure delay | How long mains (AC) power must be missing before the panel reports a power failure. | 0–999 s |
| Call attempts to user | How many times the panel calls a user about an event. **SP5** doesn't make event calls: users get event SMS only, so this setting isn't used. | 0–99 |
| Text encoding | The character set the panel uses for object, area and zone names. Choose the one that matches the language of your names. | English, Baltic, Cyrillic alphabet, Central European, Greek, Turkish, Hebrew, Arabic, Vietnamese |
| Hang-up call after | Under **Incoming Call Handling**. When a user calls to switch an output, the panel answers and holds the call for this time before it hangs up and switches the output, so the call shows in the mobile operator's call records. | 0–99 s |
| Prevent event flooding (Suspend reporting) | Stops reporting an event that repeats too often. The next two settings set the limits. | on / off |
| Suspend if the same event repeats more than … within … | Reporting of an event is suspended when it repeats more than this many times within this time. | 0–99 times; 0–99 s |
| Resume reporting automatically after | When reporting of a suspended event starts again. | 0–99 min |
| EOL Resistor Configuration | Under **Wired Zone Resistor Values (EOL Type)**. The resistor set for all wired zones with EOL types. See [Resistor values](#resistor-values) for each resistor. | 2k2+2k2+4k7, 1k+1k+2k2, 5k6+5k6+3k3, 5k6+3k3+5k6, 3k3+6k8+3k3, 2k2+4k7+8k2, 10k+10k+5k6, 4k7+4k7+2k2 |
| Tamper activation triggers zone | On: a tamper on a zone also triggers the zone. Off: the tamper reports only a trouble, so a tamper on a fire zone is not reported as a fire. | on / off |

#### Access & Permissions

These codes protect direct configuration of the panel over USB and Protegus2. The **Limited access permissions** below them set what a user signed in with the **Limited access** code can do on each page. Only a **Full access** user can change them.

| Setting | What it does | Values |
|---|---|---|
| Full access | The **Full access** code. Gives access to every setting. Hidden when you are signed in with **Limited access**. | up to 6 characters |
| Limited access | The **Limited access** code. What it allows is set by the permissions below. | up to 6 characters |
| SMS programming | The code for configuring the panel by SMS commands. Not read from the panel when you are signed in with **Limited access**. | up to 6 characters |
| Account ID | Lets **Limited access** change the **Account ID**. | on / off |
| Communication | Access to **Networks**, **CMS Reporting** and **Protegus2 reporting**. | Read/Write / Read only / Hidden |
| Areas and zones | Access to **Areas (Partitions)** and **Zones**. | Read/Write / Read only |
| Terminals | Access to **Terminals**, and to the terminal of each zone and sensor. | Read/Write / Read only |
| Devices & Interfaces | Access to **Keypads**, **Expanders**, **Wireless**, **Sensors** and **Thermostats**. | Read/Write / Read only |
| Users | Access to **User list**, **Groups** and **Black list**. The users are always read from the panel. | Read/Write / Read only |
| System events | Access to **System events**. With **Hidden**, the **System events** group on the **SMS reporting** tab and the **Periodic test** switch on **CMS Reporting** are not shown either. | Read/Write / Read only / Hidden |
| Automation | Access to **Schedules**, **Scenes** and **Holidays**. | Read/Write / Read only |

!!! note
    **Read/Write**: the installer can change the page. **Read only**: the page is read-only. **Hidden** (Communication and System events only): the pages are removed from the menu; with Communication hidden, its settings are not read from the panel at all. A **Hidden** set earlier for another part works as **Read only**.

Some changes also change other pages. With **Limited access**, the app cancels a change that would alter a page you can't edit, and names that page, for example **This change would also affect Automation, which you are not allowed to edit. The change was cancelled.** Deleting a zone used in a scene needs **Automation**; disabling an area, or removing an output or schedule, that users or groups use needs **Users**.

#### Time Settings

| Setting | What it does | Values |
|---|---|---|
| Time zone | The panel's time zone. | UTC -12:00 to UTC +14:00, 38 zones including half-hour and 45-minute offsets |
| Time synchronization | Where the panel takes the time from. Select one or more sources. | WiFi, SIM, LAN, Cloud application, CMS1, CMS2 |
| Daylight saving time | Applies daylight saving time to the panel's clock. | on / off |
| NTP Server Address (LAN or WiFi) | The time server used when the time is synchronized over LAN or WiFi. | up to 31 characters |
| Periodic time update | The panel updates its clock at the interval below. Turning it on sets **Update interval** to 10 h. | on / off |
| Update interval | How often the panel updates its clock. Shown while **Periodic time update** is on. | 1–255 h |
| Panel current time | Shows the panel's clock, read when the page opens. **N/A** if it can't be read. | read-only |
| Set from PC | Sets the panel's clock to your computer's time. | button |

!!! note
    **Set from PC** sends the time to the panel immediately. It does not wait for **Write**.

#### Arming Restrictions

Turn on each trouble that should prevent the system from being armed.

| Setting | What it does | Values |
|---|---|---|
| AC Fault | Mains power failure. | on / off |
| Battery Trouble | A backup battery trouble. | on / off |
| Aux Trouble | A trouble on the AUX power output. | on / off |
| Bell Missing | No siren connected to the BELL output. | on / off |
| Bell Overcurrent | Overcurrent on the BELL output. | on / off |
| CMS Communication Trouble | The panel can't reach the monitoring station. | on / off |
| RS485 Module Fault | A module on the RS485 bus is faulty or lost. | on / off |
| Wireless Device Lost | A wireless device has sent nothing for the **Sensor lost after** time (see **Wireless**). | on / off |
| Wireless Device Low Battery | A wireless device's battery is low. | on / off |
| Fire Loop Trouble | A trouble on a fire loop. | on / off |
| Tamper Fault | An open tamper. | on / off |
| 2-Wire Fire Sensors in Alarm | A 2-wire fire loop is in alarm. | on / off |
| Antimasking fault | A detector reports masking. | on / off |

### Networks

Menu **Communication → Networks**. Here you choose which connections carry the reports to the monitoring station and to Protegus2, and set up the SIM, WiFi and Ethernet connections. A line at the top names the connections the panel can use: SIM, WiFi and Ethernet.

<img src="./protegus-app/sp5-communication-connection-desktop-content.webp" alt="Protegus2 app, SP5 Networks page in a desktop browser. An intro line: the device can use SIM, WiFi and Ethernet, and the order for CMS and Protegus2 reporting is set below. Connectivity table: LAN Active, IP 192.168.1.50, DHCP Enabled, gateway 192.168.1.1; SIM Standby, IP 10.64.12.7, operator Sample Mobile, 80 % signal; WiFi Disabled. Reporting to CMS and Reporting to Cloud cards, each with numbered steps: 1 Main path Ethernet on, 2 Back up SIM on, 3 Fallback back up WiFi off, and Switch back to Main path after 10 min. SIM card with APN internet, an empty SIM PIN and Advanced settings open: User, Password, DNS 1 8.8.8.8, DNS 2 8.8.4.4, SIM ICCID Lock off, ICCID, Preferred network MCC and MNC empty with the hint to leave them blank for automatic selection, a Network database link, and Hide SIM warning, Use SMS/Calls with internet and Disable SIM data off. WiFi card: SSID Sample-WiFi, a masked password, DHCP on, DNS 8.8.8.8. Ethernet card: DHCP on, DNS 1 8.8.8.8, DNS 2 1.1.1.1, Show trouble if any on." style="border: 1px solid #000;" />

#### Connectivity

A read-only table, one row per connection. On a narrow screen it becomes a card with one block per connection.

| Field | Shows |
|---|---|
| Connectivity | The connection: **LAN**, **SIM** or **WiFi**. |
| Status | The connection's status. See the status values under **Dashboard**. |
| IP Address | The current IP address; 0.0.0.0 when there is none. |
| DHCP | **Enabled** (address obtained by DHCP), **No IP obtained**, or **Disabled** (static IP). |
| Gateway | The gateway address, static or obtained by DHCP. |
| Operator/SSID | The mobile operator for SIM; the network name for WiFi. |
| Signal | Signal strength in %, or **N/A**. |
| Fault | Why the connection is not working. SIM: **No SIM**, **PIN error**, **LTE issues**, **Unable to register to network**, **Unknown error**. WiFi: **No SSID**, **Not connected to SSID**, **No internet**, **Method not selected**. LAN: **No LAN cable**, **DHCP trouble**, **DNS trouble**, **No voltage**. |

#### Reporting to CMS

The card lists the connections in the order the panel tries them: **Main path**, then **Back up**, then **Fallback back up**. Each step has a switch and a connection list. A connection can be used in one step only: if you choose one that another step uses, the two are swapped and the app says so, for example **Back up is now SIM: Main path took Ethernet, so the two were swapped.**

| Setting | What it does | Values |
|---|---|---|
| Main path | The connection the panel uses first to reach the monitoring station. With its switch off, the app warns **Main path is off. CMS will not receive any reports.** | on / off; SIM / WiFi / Ethernet |
| Back up | Used when the main path fails. Turning it off also turns off **Fallback back up**; turning it on again restores it. | on / off; SIM / WiFi / Ethernet |
| Fallback back up | Used when the backup path also fails. Available only while **Back up** is on. | on / off; SIM / WiFi / Ethernet |
| Switch back to Main path after … min. | How long the panel stays on a backup path before it returns to the main path. Grayed out while **Main path** is off. | 0–255 min |

#### Reporting to Cloud

The same, for reporting to Protegus2. The card is grayed out while **Enable cloud service** is off (see **Protegus2 reporting**). With **Main path** off, the app warns that the **Protegus2** app will not receive any reports.

#### SIM

**APN** and **SIM PIN** are always shown; the other settings are under **Advanced settings**. While closed, **Advanced settings** lists what is set, for example **DNS 1 8.8.8.8 · Hide SIM warning**, and it opens by itself when anything in it is set.

On panels with a built-in eSIM, **SIM to use** comes first: **Built-in SIM (eSIM)** sets up access and network selection by itself, so **APN**, **SIM PIN**, **User**, **Password**, **SIM ICCID Lock**, **ICCID** and **Preferred network** are hidden; **External SIM card** uses the nano-SIM in the holder, and with no card inserted the panel uses the eSIM <span style="color: green;">**[to confirm: which SP5 versions have a built-in eSIM]**</span>.

| Setting | What it does | Values |
|---|---|---|
| APN | The mobile data access point name from your operator. | up to 28 characters |
| SIM PIN | The SIM card's PIN code, if its PIN request is on. | 4 digits |
| User | The APN user name, if the operator requires one. | up to 28 characters |
| Password | The APN password. | up to 28 characters |
| DNS 1 | DNS server for the mobile connection. | IPv4 address |
| DNS 2 | Second DNS server for the mobile connection. | IPv4 address |
| SIM ICCID Lock | Locks the panel to the SIM card with the ICCID below. Turning it on with no ICCID stored takes the ICCID of the SIM now in the panel. Off removes the lock. | on / off |
| ICCID | The locked ICCID or, if none is stored, the ICCID of the SIM in the panel. The **Edit** link to change it appears while **SIM ICCID Lock** is on. | up to 24 characters |
| Preferred network | The preferred mobile network, as MCC (country code) and MNC (network code), for example 246 and 01. The operator's name is shown beside the boxes. | MCC and MNC: up to 3 digits each |
| Network database | Opens mcc-mnc.com, where you can look up the codes. | link |
| Hide SIM warning | Turns off the SIM trouble indication. | on / off |
| Use SMS/Calls with internet | On: the panel takes SMS and call commands and sends SMS even while it has an internet connection. Off: it uses SMS and calls only when it has no internet connection. | on / off |
| Disable SIM data | The panel does not use mobile data. | on / off |

#### WiFi

| Setting | What it does | Values |
|---|---|---|
| SSID | The WiFi network name. The panel works with 2.4 GHz networks. | up to 32 characters |
| Password | The WiFi password. | up to 55 characters |
| DHCP | On: the panel gets its address from the router. Off: enter the three settings below. | on / off |
| IP Address | The panel's static IP address. Shown when **DHCP** is off. | IPv4 address |
| Subnet mask | Shown when **DHCP** is off. | IPv4 address |
| Gateway address | Shown when **DHCP** is off. | IPv4 address |
| DNS | DNS server for WiFi. | IPv4 address |

#### Ethernet

| Setting | What it does | Values |
|---|---|---|
| DHCP | On: the panel gets its address from the router. Off: enter the three settings below. | on / off |
| IP Address | The panel's static IP address. Shown when **DHCP** is off. | IPv4 address |
| Subnet mask | Shown when **DHCP** is off. | IPv4 address |
| Gateway address | Shown when **DHCP** is off. | IPv4 address |
| DNS 1 | DNS server for the LAN connection. | IPv4 address |
| DNS 2 | Second DNS server for the LAN connection. | IPv4 address |
| Show trouble if any | Indicates LAN connection troubles. | on / off |

### CMS Reporting

Menu **Communication → CMS Reporting**. The panel can report to two monitoring stations at the same time, through the **Primary channel** and the **Parallel channel**. Each channel has its own backup channel and SMS fallback.

<img src="./protegus-app/sp5-communication-cmsreporting-desktop-content.webp" alt="Protegus2 app, SP5 CMS Reporting page in a desktop browser. Primary channel on: Communication method Network, Communication type TCP/IP, Domain or IP receiver.example.com, Port 55555, Protocol TRK8, a masked Encryption key, and Backup channel off. Parallel channel off and greyed out. Below, three groups that open and close: Receiver, Number 1 and Line 1; Behavior, Switch to backup after 3 attempts and Switch back to primary after 5 minutes; Testing, Periodic test on with Test period 1 day and Start test at 12 h 0 min, Network (IP) Ping on with Period 120 seconds, SMS Ping off, and Communication path test on, every 24 hours." style="border: 1px solid #000;" />

#### Primary channel

| Setting | What it does | Values |
|---|---|---|
| (switch in the card header) | Turns the channel on or off. Off grays out the card. | on / off |
| Communication method: | How the panel reports to this CMS. **SMS** sends every report as an SMS to the station's **Phone number**, for a TRIKDIS SMS receiver. The number and key are shared with the channel's SMS fallback, and no backup channel can be set. | Network / SMS |
| Communication type | The transport. Choosing **SMS** here is the same as the SMS method. With protocol **TL150**, only **UDP/IP** is offered. | TCP/IP, UDP/IP, SMS |
| Domain or IP | The CMS receiver's address. | up to 36 characters |
| Port | The receiver's port. | 0–65535 |
| Protocol | The reporting protocol. Choosing **TL150** switches the type to UDP/IP. | TRK, SIA DC-09_2012, SIA DC-09_2007, SIA DC-09_IPcom, TL150, TRK8 |
| Message format | The event code format inside SIA DC-09 messages. Shown for **SIA DC-09_2012** and **SIA DC-09_2007** only. | CID / SIA |
| Encryption key | The key the receiver uses to decrypt the reports. For **SIA DC-09_2012**, **SIA DC-09_2007** and **TL150**, the switch at the left of the box turns encryption on or off; while it is off, the box and **HEX** are grayed out. **SIA DC-09_IPcom** is always encrypted. | TRK: up to 6 characters. Other protocols: up to 16 characters, or exactly 32 hex digits with **HEX** |
| HEX | Enter the key as hexadecimal digits (0–9, A–F). Shown for **SIA DC-09_2012**, **SIA DC-09_2007**, **SIA DC-09_IPcom** and **TL150**. | tick box |
| Phone number | SMS method only. The CMS phone number for SMS reports. It is the same number as the SMS fallback number of this channel. | digits with an optional leading +, up to 23 |
| Encryption key | SMS method only. The key for SMS reports, shared with the SMS fallback. | up to 16 characters |
| Backup channel | Opens the backup channel settings. Not available while the channel is off or set to SMS. While closed, it shows a summary: **off**, or the type, protocol and address, for example **TCP/IP · TRK8 · backup.example.com:55555**. | — |
| Enable backup channel | Turns on the backup channel, which has its own address, port and protocol. Off grays out its settings. | on / off |
| Communication method:, Communication type, Domain or IP, Port, Protocol, Message format, Encryption key, HEX | The backup channel's settings. They work as described above. | as above |
| Enable fallback SMS channel | Sends the reports by SMS when the network channels fail. Shown when the backup channel's method is **Network**. | on / off |
| Phone number | The phone number for SMS fallback reports. If the backup channel's method is **SMS**, this is the backup channel's number. | digits with an optional leading +, up to 23 |
| Encryption key | The key for SMS fallback reports. | up to 16 characters |

!!! note
    When **SMS** is the primary channel's method, a backup channel is not available. SMS is one-way and can't carry the two-way traffic needed to supervise the connection.

#### Parallel channel

The parallel channel reports the same events to a second CMS, at the same time as the primary channel. It has the same settings as **Primary channel**, with its own backup channel and SMS fallback.

| Setting | What it does | Values |
|---|---|---|
| (switch in the card header) | Turns the parallel channel on or off. | on / off |
| All other settings | As in **Primary channel**, for the second CMS. The expandable section is also labeled **Backup channel**. | as in Primary channel |

#### Receiver

| Setting | What it does | Values |
|---|---|---|
| Number | The receiver number at the CMS. | up to 6 hex characters (0–9, A–F) |
| Line | The receiver line number at the CMS. | up to 6 hex characters (0–9, A–F) |

#### Behavior

The **Behavior** card.

| Setting | What it does | Values |
|---|---|---|
| Switch to backup after | How many failed attempts on a channel before the panel moves to its backup channel. | 0–9 attempts |
| Switch back to primary after | How long the panel stays on the backup channel before it returns to the primary. Not to be confused with **Switch back to Main path** on the Networks page, which is about SIM, Ethernet and WiFi. | 0–99 minutes |

#### Periodic test

The **Testing** card holds **Periodic test**, **Network (IP) Ping**, **SMS Ping** and **Communication path test**, each with its own switch.

| Setting | What it does | Values |
|---|---|---|
| (switch beside the test's name) | Turns the periodic test report on or off. It is the same setting as the **Periodic test** event on **System events**. With **Limited access**, it can be changed only when **System events** is **Read/Write**, and it isn't shown when **System events** is **Hidden**. | on / off |
| Test period | How often the panel sends a test report. | 0–255 hours; with **Start test** on, 0–10 day(s) |
| Start test | Sends the test at a fixed time of day. Off: no fixed time. | on / off |
| h, min (two boxes) | The time of day for the test. Editable only with **Start test** on. | 0–23 h, 0–59 min |

!!! note
    Turning on **Start test** changes the **Test period** unit to days and rounds the period up to whole days: 30 hours becomes 2 days, and 1–24 hours becomes 1 day. 0 stays 0, and more than 10 days becomes 10.

#### Network (IP) Ping

| Setting | What it does | Values |
|---|---|---|
| (switch beside the test's name) | Turns the network ping to the CMS on or off. | on / off |
| Period | How often the panel pings the CMS over the network. | 0–990 seconds, in steps of 10 |

#### SMS Ping

| Setting | What it does | Values |
|---|---|---|
| (switch beside the test's name) | Turns the SMS ping to the CMS on or off. | on / off |
| Period | How often the panel sends an SMS ping. | 1–4095 minutes |

#### Communication path test

| Setting | What it does | Values |
|---|---|---|
| (switch beside the test's name) | Turns the communication path test on or off. | on / off |
| Test every | How often the test runs, in the unit chosen beside it. | 0–99 |
| (unit) | The unit of **Test every**. | hours / day(s) |

### Protegus2 reporting

Menu **Communication → Protegus2 reporting**. Reporting to the **Protegus2** cloud.

<img src="./protegus-app/sp5-communication-cloudreporting-desktop-content.webp" alt="Protegus2 app, SP5 Protegus2 reporting page in a desktop browser. Cloud settings card, switched on: a masked Cloud access code and Report in parallel with CMS on. Network order card: Ethernet, then SIM, with the note that the order for the Protegus2 app is set on the Networks page, and a Networks link." style="border: 1px solid #000;" />

#### Cloud settings

| Setting | What it does | Values |
|---|---|---|
| (switch in the card header) | **Enable cloud service**: turns on reporting to Protegus2. Off grays out this page and **Reporting to Cloud** on **Networks**. It can be turned off only over USB: over the cloud the app shows **The cloud service can't be turned off remotely. Connect over USB to turn it off.** Over USB it asks **Turn off the cloud service?** first, because the panel can then no longer be reached from the app. | on / off |
| Cloud access code | The panel's access code for the **Protegus2** cloud (default code: 123456). | 6 digits |
| Report in parallel with CMS | Sends events to Protegus2 at the same time as to the CMS, not only after the CMS has received them. | on / off |

#### Network order

Shows the order of connections for Protegus2, as set in **Networks → Reporting to Cloud**, for example SIM → Ethernet, or **No active path**. It is read-only; **Networks →** opens that page.

### Areas (Partitions)

Menu **Areas and zones → Areas (Partitions)**. An area is a part of the site that is armed and disarmed on its own. The panel has up to 16 areas; only the enabled ones are listed.

<img src="./protegus-app/sp5-areas-desktop-content.webp" alt="Protegus2 app, SP5 Areas (Partitions) page in a desktop browser: a Refresh status link, a + Add areas button and a table of two areas. 01 Home, Disarmed, entry delays 30 s and 15 s, exit delay 45 s, bell time 180 s, zones 0/10. 02 Garage, Armed, entry delays 20 s and 10 s, exit delay 30 s, bell time 120 s, zones 0/3. Each row has an Edit link." style="border: 1px solid #000;" />

#### Area list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the area and zone states from the panel again. | button |
| + Add areas | Opens **Add areas**. | button |
| Status | The area's live state. | Armed, Staying, Sleeping, Disarmed, Arming…, Disarming…, -- |
| Number | The area number. | 01–16 |
| Area name | The area's name. Edit it in the cell. | see the area popup |
| Entry delay 1 (s) | Edit in the cell. See the area popup. | 1–999 s |
| Entry delay 2 (s) | Edit in the cell. See the area popup. | 1–999 s |
| Exit delay (s) | Edit in the cell. See the area popup. | 1–999 s |
| Bell time (s) | Edit in the cell. See the area popup. | 1–999 s |
| Zones (Violated/Total) | How many of the area's zones are violated now, and how many zones the area has. | n/m |
| Edit | Opens the area popup. | link |

#### Add areas (popup)

| Setting | What it does | Values |
|---|---|---|
| (tick box per area) | Tick an area to enable it; untick it to disable it. The list shows all 16 areas with their ID and name. | on / off |

!!! note
    If you disable or remove an area that is still in use, the app asks you to confirm. It then removes the area from every zone, output, keypad, wireless device, user, group, scene and from other areas' **Conditional arming**.

#### Area popup

Opens from **Edit**. The title shows the area's name and number. **Remove area** at the bottom disables the area.

| Setting | What it does | Values |
|---|---|---|
| Number | The area number. Changing it opens that area's settings and discards unsaved changes. | 1–16 |
| Area name | The area's name. Required. | up to 19 characters |
| Assigned zone | The zones in this area. Ticking a zone adds this area to that zone. **+ Add new zone** creates a zone in this area when a free zone and a free terminal exist. | zones with a terminal |
| Entry delay 1 | Time to disarm after a **Delay** zone is triggered. | 1–999 s |
| Entry delay 2 | Time to disarm after a **Delay 2** zone is triggered. | 1–999 s |
| Exit delay | Time to leave after arming. | 1–999 s |
| Tamper action | What a tamper in this area does. **No area alarm**: reports only, no siren. **Alarm when armed**: the siren sounds only while the area is armed. **Always alarm**: the siren sounds even when disarmed. | No area alarm / Alarm when armed / Always alarm |
| Keyswitch mode | Whether a **Keyswitch** zone in this area works by level or by pulse. | Level / Pulse |
| Bell time | How long the siren sounds. | 1–999 s |

#### Advanced

The collapsed section at the bottom of the area popup.

| Setting | What it does | Values |
|---|---|---|
| Re-ARM | After the area is disarmed, arms it again when the entry delay has passed, if no zone was violated. | on / off |
| Auto-arm | Arms the area automatically after the **Auto-arm time**, regardless of any conditions. If arming fails, the panel reports **Auto arm failed**. | on / off |
| Auto-arm time | The time for **Auto-arm**. Editable while **Auto-arm** is on; turning **Auto-arm** on sets it to 1 min. | 1–999 min |
| Arm mode if no exit | If nobody leaves during the exit delay, the area arms in this mode instead of away. | Arm away / Stay / Sleep |
| Intellizone delay | For zones with **Intelli zone** on: an alarm needs at least two such zones to trigger within this time. | 0–999 s |
| Squawk | The siren chirps briefly when the area is armed or disarmed. | on / off |
| Conditional arming | This area is armed automatically when all the selected areas are armed. If any of them isn't armed, this area stays disarmed. | the other enabled areas |

When you remove an area, the app resets it to: **Entry delay 1** 30 s, **Entry delay 2** 45 s, **Exit delay** 30 s, **Bell time** 120 s, **Intellizone delay** 20 s, **Tamper action** No area alarm, **Keyswitch mode** Level, **Arm mode if no exit** Stay, and the other options off. An area you add again starts from these values.

### Zones

Menu **Areas and zones → Zones**. A zone is one detector input with its area, definition and circuit type. The panel has up to 192 zones; only zones with a terminal are listed.

<img src="./protegus-app/sp5-zones-desktop-content.webp" alt="Protegus2 app, SP5 Zones page in a desktop browser: a Refresh status link, a search box, a + Add button with a drop-down arrow, and a table of 12 zones, all OK. Examples: 01 Front door, area Home, definition Delay, input SP5 1 I/O, type EOL; 03 Kitchen smoke, Fire, SP5 3 I/O; 06 Garage door, area Garage, input RS485 Garage iO8, 1 I/O; 08 Back door on Keypad 1 IN; 13 Terrace door on Smart Door/Window sensor ID1; 15 Outdoor siren tamper, areas Home and Garage, 24 Hour, Smart Outdoor siren ID3; 16 Boiler room leak, Smart Water leakage sensor ID4. Each row has an Edit link." style="border: 1px solid #000;" />

#### Zone list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the zone states from the panel again. | button |
| Search | Filters the list by zone name. | text |
| + Add | Opens the zone popup on the first free zone. The arrow beside it opens **Add ATZ zone** (needs two free zones) and **Add multiple zones**. With **Limited access**, shown only when **Terminals** is **Read/Write**. | button |
| Status | The zone's live state. | OK, Trouble, Violated, Bypassed, -- |
| Number | The zone number. | 01–192 |
| Name | The zone's name. Edit it in the cell. | up to 23 characters |
| Area | The zone's areas. A zone with no area shows **Not assigned** and a list to assign one. | enabled areas |
| Definition | How the zone reacts. Edit it in the cell. See **Zone definitions** below. | 12 definitions |
| Input | The terminal the zone uses. Change it in the zone popup. | terminal name, or Disabled |
| Type | The circuit type. Edit it in the cell. **N/A** for the second zone of an ATZ pair. | the types the terminal allows |
| Edit | Opens the zone popup. | link |

!!! note
    Choosing another **Definition**, in the list or in the zone popup, sets **Delay** and **CID code** to that definition's values (see **Zone definitions**). Choosing the definition the zone already has changes nothing.

#### Zone popup

Opens from **Edit**, from **+ Add**, from **Terminals → Assign function → Assign zone input**, and from **+ Add new zone** in the area popup. **Reset I/O terminal** at the bottom frees the terminal. For a zone on a 2-wire fire terminal, the popup shows only **Name**, **Assign terminal** and **Assign area**.

| Setting | What it does | Values |
|---|---|---|
| Name | The zone's name. Required. | up to 23 characters |
| Assign terminal | The input the zone uses. Only free input terminals are listed: not used by another zone, not used as an output, and not measuring temperature or voltage. If the terminal doesn't support the current **Type**, Type changes to EOL. With **Limited access**, it can be changed only when **Terminals** is **Read/Write**. | free input terminals |
| Assign area | The areas the zone belongs to. **+ Add new area** opens **Add areas**. | enabled areas |
| Definition | How the zone reacts. Changing it, here or in the **Zones** list, also sets **Delay** and **CID code** to the new definition's values, replacing any values set before. | 12 definitions |
| Type | The circuit type. See **Zone types** below. | the types the terminal allows |
| Delay | The zone's response time: how long the input must be violated before the zone triggers. | 0–9999 ms |
| Intelli zone | An alarm needs at least two zones with this option to trigger within the area's **Intellizone delay**. | on / off |
| Inactivity time | How long the zone ignores repeated triggers. Shown only if the panel supplies the value. | 0–65535 min |

#### Zone Behavior

The collapsed section at the bottom of the zone popup.

| Setting | What it does | Values |
|---|---|---|
| Chime (Entry alert) | The keypad beeps when the zone is triggered. | on / off |
| Can be bypassed | Users can bypass the zone. | on / off |
| Auto bypass on arm (force arm) | A zone that is violated when the area is armed is bypassed automatically. | on / off |
| Violation reminder | Gives a reminder while the zone stays violated. Turning it on sets **Reminder interval** to 10. | on / off |
| Reminder interval | How often the reminder repeats while the zone stays violated. To stop it, turn off **Violation reminder**. | 1–9999 min |
| CID code | The Contact ID event code the zone reports. | 3 hex characters |
| Report | Turns reporting of this zone on or off. Sets both boxes below. | on / off |
| CMS (Central monitoring station) | Reports the zone's alarm and restore to the CMS. | on / off |
| Protegus2 | Reports the zone's alarm and restore to Protegus2. | on / off |

Which supervisors receive a zone's alarms by SMS is set in **User list → Edit user → SMS reporting**.

!!! note
    To free a zone's terminal, use **Reset I/O terminal**: **Not assigned** can't be picked in **Assign terminal**. The reset also returns the zone to basic settings (name Zone *n*, **Instant**, **NO**, the first enabled area, CID code 130, **Delay** 400, **Can be bypassed** on, no SMS reporting to supervisors). Press **Save** to apply it.

#### ATZ Zone properties (popup)

Opens from **+ Add → Add ATZ zone**. Sets up two zones, A and B, on one terminal. Required: both names and a terminal. After saving, each zone is edited in the normal zone popup; **Intelli zone** is set there.

| Setting | What it does | Values |
|---|---|---|
| Assign terminal | The terminal for both zones. Zone B is placed on the paired "- ATZ" terminal. | on-board IO1–IO10, and I/O 1–8 of **iO-8** and **iO8-LORA** expanders |
| Type | The circuit type, shared by both zones. | ATZ / ATZ_T |
| Name | Zone A and zone B each have their own name. Required. | up to 23 characters |
| Assign area | For each zone. | enabled areas |
| Definition | For each zone, as in the zone popup. | 12 definitions |
| Delay | For each zone, as in the zone popup. | as in the zone popup |
| Inactivity time | For each zone, as in the zone popup. | as in the zone popup |
| Zone Behavior A, Zone Behavior B | The **Zone Behavior** settings for each zone. | as in the zone popup |

#### Add multiple zones (popup)

Creates several zones at once with the same settings. When it opens, the app sets the first enabled area, **24 Hour**, **NO** and **Delay** 400. The new zones are named Zone *n* and get the CID code of the chosen definition.

| Setting | What it does | Values |
|---|---|---|
| Assign terminal | The terminals to create zones on. The counter shows how many free zones remain. | free input terminals, except the second terminal of ATZ pairs |
| Assign area | The areas of the new zones. | enabled areas |
| Definition | The definition of the new zones. Also sets **Delay**. | 12 definitions |
| Type | The circuit type. Only types that all the selected terminals support are offered. | allowed types |
| Delay | The zones' response time. | 0–9999 milliseconds |

#### Zone definitions

The last column shows the **Delay** and **CID code** the app sets when you choose the definition, in the popup or in the **Zones** list.

| Definition | What it does | Delay, CID code |
|---|---|---|
| 24 Hour | Always active, armed or not. For glass-break and tamper detectors. | 400, 133 |
| Keyswitch | Arms and disarms the zone's areas from a switch. See **Keyswitch mode** in the area popup. | 400, 409 |
| Instant | Alarm at once when the area is armed. | 400, 130 |
| Fire | Always active, for fire detectors. Alarm at once. | 2000, 110 |
| Delay | Starts **Entry delay 1** when triggered while armed. For entry doors. | 400, 134 |
| Interior | Alarm at once when armed, but waits for the entry delay if a Delay zone was triggered first. For motion detectors near the entrance. | 400, 132 |
| Silent | Reports an alarm when armed, without the siren. | 400, 146 |
| Silent 24h | Reports an alarm at any time, without the siren. For panic buttons. | 400, 122 |
| Interior Stay | As **Interior**, but not protected when the area is armed in Stay mode. | 400, 132 |
| Instant Stay | As **Instant**, but not protected when the area is armed in Stay mode. | 400, 130 |
| Delay 2 | As **Delay**, using **Entry delay 2**. | 400, 134 |
| Mimic | For monitoring only: the zone's state is shown, but it raises no alarm, sends no reports and is skipped when the panel checks for open zones before arming. | 400, CID code unchanged |

#### Zone types

The wiring of each type is shown under [Connecting detectors](#connecting-detectors). The resistor values are set in **System options → Wired Zone Resistor Values (EOL Type) → EOL Resistor Configuration**.

| Zone source | Name in terminal lists | Types allowed |
|---|---|---|
| On-board terminals IO1–IO10 | **SP5 1 I/O** … **SP5 10 I/O** | NO, NC, EOL, EOL_T, ATZ, ATZ_T, 3EOL |
| Second zone of an on-board ATZ pair | **SP5 *n* I/O - ATZ** | the pair's ATZ type (shown as N/A) |
| IO9 or IO10 as a 2-wire fire loop | **SP5 9 I/O - 2-wire fire zone**, **SP5 10 I/O - 2-wire fire zone** | none to choose: a fixed 2.2 kΩ end-of-line resistor |
| **iO-8** and **iO8-LORA** expanders, I/O 1–8 | RS485 *expander name*, *n* I/O (second ATZ zone: … - ATZ) | NO, NC, EOL, EOL_T, ATZ, ATZ_T, 3EOL |
| **iO-LORA** expander | RS485 *expander name* IN | NO, NC |
| Wireless devices | e.g. Smart Door/Window sensor ID1, Smart Outdoor siren ID3 | NO, NC, EOL or EOL_T. The first three work the same; EOL_T also monitors the detector's tamper. A device learned in the app gets **EOL_T** |
| Keypad inputs | Keypad *n* IN | Paradox keypads: NO, NC, EOL. FLEXi keypads: NO, NC, EOL, EOL_T |

### Terminals

Menu **Terminals**. Lists every terminal of the panel, the RS485 expanders, the wireless devices and the keypads, and what each one is used for. Use it to give a free terminal its function: zone, output or sensor.

<img src="./protegus-app/sp5-terminals-desktop-content.webp" alt="Protegus2 app, SP5 Terminals page in a desktop browser: an Add filter link, a Terminals button with a drop-down arrow and the terminal list. SP5 1 I/O to SP5 5 I/O are zones such as Front door and Hall PIR, status OK; SP5 7 I/O Heating and SP5 8 I/O Garden lights are outputs, ON; SP5 9 I/O Living room temperature is a temperature sensor; SP5 6 I/O and SP5 10 I/O are free, with an Assign function link; BELL- Siren and REL Garage gate are outputs, OFF. Further down are group rows for the Garage iO8 expander, Wireless with an RF-S8 receiver, and the Hall and Garage keypads, all Online, each followed by its terminals and Zone settings, Output settings or Sensor settings links." style="border: 1px solid #000;" />

#### Terminal list

The on-board terminals come first, then a group for each RS485 expander, the wireless devices and each keypad, with its status.

| Setting | What it does | Values |
|---|---|---|
| Add filter | Shows only terminals of the ticked kinds. You can tick several. | Inputs / Outputs / Zones / -- Available terminal -- |
| Terminals → Scan for new devices | Reads the expanders and keypads from the panel again and rebuilds the list. | menu item |
| Terminals → Print list | Prints the terminal list with the panel's Unique ID. | menu item |
| Terminal | The terminal's name. | — |
| Name | The name of the zone, output or sensor on the terminal. Edit it in the cell. **+ Add name** when it has none. | up to 23 characters |
| Type | What the terminal is used for. A second pill shows a sensor that shares the terminal. | Zone, Output, Sensor, Temperature, Voltage, Resistance, Humidity |
| Status | Zone: its state. Output: whether it is on. Otherwise --. | OK, Trouble, Violated, Bypassed; ON, OFF |
| Zone settings | Opens the zone popup (see **Zones**). | link |
| Output settings | Opens the output popup (see **Outputs (PGM)**). | link |
| Sensor settings | Opens the sensor popup (see **Sensors**). | link |
| Assign function | Shown for a free terminal. Opens **Assign terminal function**. | link |

!!! note
    With **Limited access**, a terminal's function can be assigned, changed or reset only when **Terminals** and the part that owns the function are both **Read/Write**: **Areas and zones** for a zone, **Devices & Interfaces** for an output or sensor. With **Terminals** set to **Read only**, this page is read-only, and on **Zones** and **Sensors** the terminal is shown but can't be changed. Wireless devices' zones and outputs don't depend on **Terminals**.

!!! note
    A terminal can have only one function: zone, output or sensor. The exception is a resistance sensor, which can measure a terminal that is also a zone. To reuse a terminal, free it first: **Reset I/O terminal** in the zone or output popup, or **Reset sensor** in the sensor popup.

#### Assign terminal function (popup)

The popup offers only the functions the terminal supports. The sensor functions are under **More functions** when a zone or output is also offered. A resistance sensor is assigned on **Sensors**, because it can share a terminal with a zone.

| Setting | What it does | Values |
|---|---|---|
| Zone input | The terminal becomes a detector input. Opens the zone popup on the first free zone. | button **Assign zone input** |
| PGM output | The terminal drives an external device: a relay, lock, gate motor or indicator light. Opens the output popup on the first free output. If an on-board terminal is measured by a sensor, the app first asks to remove it from the sensor. | button **Assign PGM output** |
| Temperature | Measures temperature with an NTC 10K sensor. Opens the sensor popup. | button **Assign temperature input** |
| Voltage | Measures an external DC voltage, 0–12 V; up to 30 V on IO8. Opens the sensor popup. | button **Assign voltage input** |

#### Which terminals offer which functions

Temperature and voltage on an on-board terminal need a terminal with no zone, output or other sensor.

| Terminal | Zone input | PGM output | Temperature | Voltage |
|---|---|---|---|---|
| **SP5 1 I/O** … **SP5 10 I/O** | yes | yes | yes | yes |
| **SP5 9 I/O** / **SP5 10 I/O - 2-wire fire zone** | yes | — | — | — |
| BELL- | — | yes | — | — |
| REL | — | yes | — | — |
| RS485 *name* IN (**iO-LORA**) | yes | — | — | — |
| RS485 *name* OUT (**iO-LORA**) | — | yes | — | — |
| RS485 *name* 1W (**iO-LORA**) | — | — | yes | — |
| RS485 *name*, *n* I/O (**iO-8**, **iO8-LORA**) | yes | yes | — | — |
| Wireless detectors, repeaters, siren and keypad tamper inputs | yes | — | yes, except S8/S9 series devices | yes |
| C8/C9 series SH AC plug (… IN and … OUT) | IN | OUT | yes | yes |
| S8/S9 series Smart Socket | — | yes | — | yes |
| Keypad *n* IN | yes | — | — | — |
| Keypad Temperature (**FLEXi SK-LCD Touch**, serial starting 1D) | — | — | yes | — |

### Keypads

Menu **Devices & Interfaces → Keypads**. Lists the keypads on the keypad bus (up to 16), their areas and utility keys, and the settings shared by all keypads.

<img src="./protegus-app/sp5-keypads-desktop-content.webp" alt="Protegus2 app, SP5 Keypads page in a desktop browser: a Refresh status link, a Scan for new keypads button and two online keypads: Hall keypad, serial 52A1C3F0, areas Home and Garage; Garage keypad, serial 51B20417, area Garage. Each has an Edit link and a bin icon. Below, Global Keypad Parameters: Security &amp; Access with Duress code type Disabled, Lock keypad for 5 min after 5 incorrect codes, ARM without code and 6-digit user code on; Emergency Alarms with Panic Alarm Audible, Medical Alarm Silent and Fire Alarm Audible; Technical Settings with Custom Entry Beep, Enable Fingerprint Support and Do Not Change Charset off." style="border: 1px solid #000;" />

#### Keypad list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the keypads' online status again. | button |
| Scan for new keypads | Reads the keypads connected to the keypad bus and updates the list. | button |
| Status | The keypad's live state. | Online, Lost, Alarm, Unknown, N/A |
| Name | The keypad's name, used by the app only. Edit it in the cell. | up to 19 characters |
| Serial | The keypad's serial number. The first two characters identify the model (see **Keypad serial prefixes**). | 8 hex characters |
| Assign area | The areas the keypad controls. | enabled areas: up to 2 on keypads with a serial starting 51 or 1E, up to 16 on other FLEXi keypads. Paradox keypads ignore this setting and show only 2 areas (**K636**: 1) |
| Edit | Opens the keypad popup. | link |
| (bin icon) | Removes the keypad after asking: **This item will be removed from other settings that can no longer use it, such as scenes. Do you want to continue?** The zone on its input is reset, and its temperature sensor is reset and unlinked from thermostats and scenes. | button |

#### Keypad popup

Opens from **Edit**. The header shows the keypad's name and serial.

| Setting | What it does | Values |
|---|---|---|
| Name | The keypad's name. Required. | up to 19 characters |
| Assign area | As in the list. | as in the list |
| Utility key 1 | On keypads with a serial starting 1D, 1B or 52, it switches an output like keys 2–6. On all other keypads it shows **Area status (fixed)** and can't be changed. | Not assigned, or an output |
| Utility key 2 … Utility key 6 | Each key switches one output. Only outputs with the **Remote control** definition are listed, with their terminal. | Not assigned, or an output |

#### Security & Access

Under **Global Keypad Parameters**: these settings apply to all connected keypads.

| Setting | What it does | Values |
|---|---|---|
| Duress code type | How a user forms a duress code: their own code with the last digit one higher, or with 0 instead of the first digit. The panel then reports a **Duress alarm**. | Disabled / Higher last digit / Zero instead of first digit |
| Lock keypad for … min, after … incorrect codes. | Locks the keypad for this long after this many wrong codes. | 0–99 min; 0–20 codes |
| ARM without code | Users can arm without entering a code. | on / off |
| 6-digit user code | User codes have 6 digits; off, 4 digits. Off by default. The **Keypad code** of each user follows this. | on / off |

#### Emergency Alarms

How the system reacts to the emergency key combinations on a keypad.

| Setting | What it does | Values |
|---|---|---|
| Panic Alarm | **Audible**: reports the alarm and sounds the siren. **Silent**: reports without sound. **Disabled**: the keys do nothing. | Disabled / Silent / Audible |
| Medical Alarm | As **Panic Alarm**, for the medical keys. | Disabled / Silent / Audible |
| Fire Alarm | As **Panic Alarm**, for the fire keys. | Disabled / Silent / Audible |

When the keypad panic alarm is set to **Audible**, the alarm sounds on all keypads, whichever area each keypad is assigned to.

#### Technical Settings

| Setting | What it does | Values |
|---|---|---|
| Custom Entry Beep | The keypad sounds the entry delay beep intermittently. | on / off |
| Enable Fingerprint Support | For a fingerprint reader with the Wiegand 26/34 protocol. Wiegand readers don't work in firmware 1.00. | on / off |
| Do Not Change Charset | The panel doesn't change the character set of zone and area names sent to **FLEXi SK-LCD Touch** keypads. | on / off |

#### Keypad serial prefixes

The app shows only a keypad's serial; the first two characters decide what it allows. The model names are those the app uses.

| Serial starts with | Keypad | Areas | Utility key 1 | Zone types on its input |
|---|---|---|---|---|
| 1D | **K32LCD+** (Paradox) | 2 | free | NO, NC, EOL |
| 1D | **FLEXi SK-LCD Touch**; has a temperature sensor (**Keypad Temperature**) | up to 16 | free | NO, NC, EOL, EOL_T |
| 1B | **TM50**, **TM70** (Paradox) | 2 | free | NO, NC, EOL |
| 52 | **FLEXi SK-LCD Button** | up to 16 | free | NO, NC, EOL, EOL_T |
| 1E | **FLEXi SK-LED Touch** | up to 2 | Area status (fixed) | NO, NC, EOL, EOL_T |
| 51 | **FLEXi SK-LED Button** | up to 2 | Area status (fixed) | NO, NC, EOL, EOL_T |
| 11 | **K636** (Paradox) | 1 | Area status (fixed) | NO, NC, EOL |
| 12, 13, 14, 1C | **K10V(H)**, **K32 LED**, **K32+ LED**, **K35** (Paradox) | 2 | Area status (fixed) | NO, NC, EOL |

### Expanders

Menu **Devices & Interfaces → Expanders**. Lists the modules on the RS485 bus: input/output expanders, wireless receivers and communicators. The panel recognizes connected modules; add them to the list with a scan.

<img src="./protegus-app/sp5-expanders-desktop-content.webp" alt="Protegus2 app, SP5 Expanders page in a desktop browser: a Refresh status link, an Expanders button with a drop-down arrow, and two online modules. ID 1, iO8 expander named Garage iO8, serial 0A1B2C, firmware 1.04, 13.7 V. ID 2, RF-S8 named Wireless receiver, serial 1B7C40, firmware 1.02, 13.6 V. RSSI is N/A for both. Each row has a bin icon." style="border: 1px solid #000;" />

#### Expander list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the modules' status, signal and supply voltage again. | button |
| Expanders → Scan for new expanders | Reads the RS485 modules the panel has detected. | menu item |
| Expanders → Add manually | Opens **Add manually**. | menu item |
| Status | The module's live state. | Online, Lost, Alarm, Unknown, N/A |
| ID | The module's number, given automatically in the order the modules are added. | number |
| Type | The module type. | see **RS485 module types** |
| Name | The module's name. Edit it in the cell. | up to 23 characters |
| Serial number | The module's serial number. | hex |
| Firmware | The module's firmware version. | — |
| RSSI, % | Signal strength of radio modules. | 1–100 %, or N/A |
| Voltage, V | The module's supply voltage. | volts |
| (bin icon) | Removes the module at once, without asking. | button |

#### Add manually (popup)

Use it only when the scan does not find a module. A module added here connects over RS485 once registered. Button: **Add expander**.

| Setting | What it does | Values |
|---|---|---|
| Device type | The module type. Required. **RF-LORA**, **RF-C8/C9**, **RF-S8/S9**, **T16** communicator and **T16v2** communicator can be added only once per system. | **iO-LORA** expander, **iO-8** expander, **T16** communicator, **RF-LORA**, **RF-C8/C9**, **iO8-LORA** expander, **PB-LORA**, **T16v2** communicator, **RF-S8/S9** |
| Serial number | Printed on the device label. Required. | 6 hex characters, as on the label, e.g. A3F012 |
| Name | The module's name. If left empty, the slot keeps its current name. | up to 23 characters |

#### RS485 module types

Other module types the panel may report are shown by name only.

| Type shown | Add manually | Once per system | Terminals it adds |
|---|---|---|---|
| **iO-LORA** expander | yes | — | 1 input (IN), 1 output (OUT), 1 temperature input (1W) |
| **iO-8** expander | yes | — | 8 I/O, each a zone or an output; ATZ possible |
| **iO8-LORA** expander | yes | — | as **iO-8** expander |
| **RF-LORA** | yes | yes | none; used for the **iO-LORA** and **iO8-LORA** expanders and the **PB-LORA** panic button |
| **RF-S8/S9** | yes | yes | none; enables **Wireless** for S8/S9 series wireless devices |
| **RF-C8/C9** | yes | yes | none; enables **Wireless** for C8/C9 series wireless devices |
| **T16** communicator | yes | yes | none |
| **T16v2** communicator | yes | yes | none |
| **PB-LORA** | yes | — | none; the panic button appears in the zone list |

### Wireless

Menu **Devices & Interfaces → Wireless** (page heading **Wireless devices**). Lists the wireless devices learned by the panel, up to 42. The page works only with a wireless receiver on the RS485 bus (**RF-S8/S9** or **RF-C8/C9**); without one it shows **There is no wireless sensor receiver in the system**.

<img src="./protegus-app/sp5-wireless-desktop-content.webp" alt="Protegus2 app, SP5 Wireless devices page in a desktop browser: a Refresh status link, a gear button, a Scan for new devices button and four online S8/S9 series devices, each with a zone. 1 Smart Door/Window sensor, Terrace door, area Home, 86 %, 3.1 V. 2 Smart PIR detector, Living room PIR, area Home, 72 %, 3.05 V. 3 Smart Outdoor siren, Outdoor siren tamper, areas Home and Garage, 64 %, 3.2 V. 4 Smart Water leakage sensor, Boiler room leak, area Home, 78 %, 2.9 V. Each row shows a serial number, a device picture and an Edit link." style="border: 1px solid #000;" />

#### Wireless device list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the devices' status, signal and battery again. | button |
| (gear icon) | Opens **Wireless settings**. | button |
| Scan for new devices | Puts the panel into learning mode to add devices. | button |
| Status | The device's live state. | Online, Lost, Alarm, Unknown, N/A |
| ID | The device's number, used in its terminal name (e.g. Smart Door/Window sensor ID1). | number |
| Type | The device model. | see **Receivers and device families** |
| Name | The name of the zone or output assigned to the device. Edit it in the cell. | text |
| Serial number | The device's serial number. | — |
| Assign area | The areas of the device's zone and output. | read-only |
| RSSI, % | Signal strength. | 1–100 %, or N/A |
| Battery, V | Battery voltage. | volts, or N/A |
| Edit | Opens **Configuration**. | link |

#### Wireless settings (popup)

| Setting | What it does | Values |
|---|---|---|
| Sensor lost after | A wireless device that sends nothing for this long is reported lost. Applies to all wireless devices. Whether a lost device blocks arming is set in **System options → Arming Restrictions**. | 1–2880 min |

#### Scan for new devices (popup)

The panel listens for new devices. Press the device's pairing key as its instructions say, until its green light stays on for 2 seconds. All areas must be disarmed and the system must have no faults.

| Setting | What it does | Values |
|---|---|---|
| Status: Scanning | Devices found appear in the list, marked **NEW** (learned now) or **CONFIGURED** (already registered). | — |
| Scanning time | The time since learning started. | m:ss |
| Done | Stops learning and shows the result. Closing the popup also stops learning. | button |
| Scan Complete: … New Device(s) Added | The devices that were paired. Click a device to open its **Configuration**. | list |

When a device is learned, the app sets it up:

- A detector or siren gets the first free zone that is not a Fire zone, with type **EOL_T**. The definition is **24 Hour** for S8/S9 series devices, **Fire** for C8/C9 series smoke detectors and **Instant** for other C8/C9 series devices. The zone gets area 1 if it had none.
- The S8/S9 series Smart Socket and C8/C9 series SH AC plug get the first free output with the **Remote control** definition.
- Keyfobs get area 1 and user 1. The S8/S9 series Smart SOS button also gets **Key 4 action** set to **Panic**.
- With **Limited access** and **Areas and zones** not **Read/Write**, the device is added without a zone, and the app shows **The device was added without a zone because you do not have the following permission: Areas and zones.**

#### Configuration: zone

Opens from **Edit**, or from a device in the scan result. The header shows the device type, serial number, signal and battery. Which sections appear depends on the device. **Delete Sensor** at the bottom asks to confirm, then removes the device, resets its zone and releases its output. With **Limited access**, it is canceled if it would change a page you can't edit.

| Setting | What it does | Values |
|---|---|---|
| Name | The name of the device's zone. Required. | up to 23 characters |
| Assign area | The zone's areas. **+ Add new area** opens **Add areas**. | enabled areas |
| Definition | The zone definition (see **Zones**). Choosing another definition sets **Delay** and **CID code** to its values, as on **Zones**. | 12 definitions |
| Delay | The zone's response time, as on **Zones**. | 0–9999 milliseconds |
| Zone Behavior | The same settings as **Zone Behavior** on **Zones**. **Type** and **Intelli zone** are set on the Zones page only. | as on Zones |

#### Configuration: output

For the S8/S9 series Smart Socket and the C8/C9 series SH AC plug. The settings work as in the output popup (see **Outputs (PGM)**).

| Setting | What it does | Values |
|---|---|---|
| Name | The output's name. Required. | up to 23 characters |
| Assign area | Shown for the siren, **System state**, **Flash** and **Strobe** definitions. | enabled areas |
| Definition | What drives the output. | 11 definitions |
| Mode | **Level** or **Pulse**. Shown for **Remote control** only. Same as **Type** in the output popup. | Level / Pulse |
| Pulse time | How long a pulse lasts. Shown for **Pulse**. | 0–9999 s |
| Need code in Keypad | See **Outputs (PGM)**. Shown for **Remote control** only. | on / off |
| CMS (Central monitoring station) | Under **Output Behavior**. Reports the output switching on and off to the CMS. | on / off |
| Protegus2 | Under **Output Behavior**. Reports it to Protegus2. | on / off |

#### Configuration: area, user and keys

For sirens, keyfobs, the S8/S9 series Smart SOS button and the C8/C9 series wireless keypad.

| Setting | What it does | Values |
|---|---|---|
| Assign area | Sirens: the areas the siren serves (several). Keyfobs, SOS button and wireless keypad: the one area they arm and disarm. | enabled areas |
| Assigned user | Keyfobs only. Events from the keyfob are logged as this user. | None, or an enabled user |
| Key 3 action | Keyfobs, except the S8/S9 series Smart SOS button: what key 3 does. | see the list below |
| Key 4 action | Keyfobs: what key 4 does. Fixed to **Panic** on the S8/S9 series Smart SOS button. | see the list below |

Key actions: **None**; **Disarm**, **Arm**, **Stay** and **Sleep** for each enabled area; **Panic**; **Silent panic**; **Output level:** and **Output pulse:** for each output with the **Remote control** definition.

#### Receivers and device families

**SP5** supports S8/S9 series devices (**RF-S8/S9**) and C8/C9 series devices (**RF-C8/C9**). The **RF-LORA** receiver is used only for the **iO-LORA** and **iO8-LORA** expanders and the **PB-LORA** panic button.

| Receiver | Device family | Devices |
|---|---|---|
| **RF-S8/S9** | S8/S9 series | Smart Keyfob, Smart SOS button, Smart Door/Window sensor, Smart PIR detector, Smart Smoke detector, Smart Water leakage sensor, Smart Indoor siren, Smart Outdoor siren, Smart Vibration detector, Smart Socket, Smart PET PIR detector, Smart Curtain PIR detector, Smart Repeater |
| **RF-C8/C9** | C8/C9 series | PIR detector, Magnetic contact, Smoke detector, Glass detector, Flood detector, Vibration detector, SH Magnetic Gate, SH Smoke and heat detector, Smoke SFW2, SH Smoke H, SH Emergency button, SH PIR2, SH Siren2, Siren, ShockSensor siren, SH AC plug, Keyfob, Wireless keypad, SH Repeater |

**RF-C8/C9:** up to 42 C8/C9 series devices in total. Limits per device type: detectors – 32; keyfobs – 32; sirens – 16; AC plugs – 16; keypads – 4; repeaters – 4.

**RF-S8/S9:** up to 42 S8/S9 series devices in total, with no separate limits per device type.

### Sensors

Menu **Devices & Interfaces → Sensors**. Lists up to 20 sensors measuring temperature, voltage or resistance, with their alarm limits. A temperature sensor can also drive a thermostat.

<img src="./protegus-app/sp5-sensors-desktop-content.webp" alt="Protegus2 app, SP5 Sensors page in a desktop browser: a Refresh status link, a + Add button and one sensor: status Ok, Living room temperature, type Temperature (zone), live reading 21.5 °C, assigned to SP5 9 I/O, with an Edit link." style="border: 1px solid #000;" />

#### Sensor list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the live readings again. | button |
| + Add | Opens the sensor popup on the first free sensor. With **Limited access**, shown only when **Terminals** is **Read/Write**. | button |
| Status | The sensor's state. **Alarm**: the reading is outside the limits. | Ok, Lost, Alarm, Unknown, N/A |
| Name | The sensor's name. Edit it in the cell. | up to 23 characters |
| Type | The sensor's source. | Temperature (zone), Voltage (IN), Resistance (IN), RS485 *expander name*, Wireless *zone name*, Keypad *keypad name* |
| Live Reading | The current value. | °C, K or °F (the sensor's **Temperature units**), V, Ω or %; -- if none |
| Assigned to | The terminal or device measured. | terminal name, or N/A |
| Edit | Opens the sensor popup. | link |

#### Sensor (popup)

**Reset sensor** at the bottom asks to confirm, then clears the sensor and unlinks it from its thermostat and scenes. With **Limited access**, it is shown only when **Terminals** is **Read/Write**.

| Setting | What it does | Values |
|---|---|---|
| Type | What the sensor measures. Changing it clears **Terminal**. | Temperature / Voltage / Resistance |
| Name | The sensor's name. Required. | up to 23 characters |
| Terminal | The source to measure. A source used by another sensor is not listed. With **Limited access**, it can be changed only when **Terminals** is **Read/Write**. | Disabled, or a free source (see **Sensor sources**) |
| Assign thermostat | Makes this sensor the trigger of a thermostat. | Disabled, or a thermostat |
| Temperature units | The unit of the reading and of **Min** and **Max**. Shown for **Temperature** only. | Celsius / Kelvin / Fahrenheit; default Celsius |
| Value offset | A correction to the measured value. | −12.5 to 12.5, one decimal, in the sensor's unit; default 0 |
| Value | Under **Min**. The lower limit. | °C, K or °F (**Temperature units**), V or Ω (follows **Type**); −3276.7 to 3276.7, one decimal |
| Notify when below | Alarm when the value falls below **Min**. | on / off |
| Value | Under **Max**. The upper limit. | °C, K or °F (**Temperature units**), V or Ω (follows **Type**); −3276.7 to 3276.7, one decimal |
| Notify when above | Alarm when the value rises above **Max**. | on / off |
| MIN MAX alarm delay | How long the value must stay below **Min** or above **Max** before the alarm. It applies to both limits; seconds are not possible. | 1 min or more |
| B Constant | The NTC thermistor's B constant, usually 3950 or 4000. Shown for **Temperature (zone)** only. | whole number |
| NTC R0 | The NTC thermistor's nominal resistance, e.g. 10000 or 4700. Shown for **Temperature (zone)** only. | Ω, in steps of 100 |

#### Sensor sources

| Source | Name in the Terminal list | Type | Condition |
|---|---|---|---|
| On-board IO1–IO10, NTC 10K thermistor | Temperature (zone) - IN *n* | Temperature | The terminal is not a zone or an output |
| On-board IO1–IO10, voltage | Voltage (IN) - IN *n* | Voltage | The terminal is not a zone or an output |
| On-board IO1–IO10, resistance | Resistance (IN) - IN *n* | Resistance | The terminal is not an output; it can also be a zone |
| **iO-LORA** expander, 1-Wire input | RS485 *expander name* | Temperature | The expander is connected |
| Wireless device | Wireless Temperature - ID *n* | Temperature | Devices other than S8/S9 series |
| Wireless device | Wireless Voltage - ID *n* | Voltage | Any wireless device |
| **FLEXi SK-LCD Touch** keypad (serial starting 1D) | Keypad Temperature - *keypad name* | Temperature | — |

### Thermostats

Menu **Devices & Interfaces → Thermostats**. A thermostat switches an output when a sensor's temperature crosses a threshold. Up to 8 thermostats. A thermostat is listed while it is switched on or has a sensor or an output set.

<img src="./protegus-app/sp5-thermostats-desktop-content.webp" alt="Protegus2 app, SP5 Thermostats page in a desktop browser: a Refresh status link, a + Add button and one thermostat: status Normal, Living room heating, mode Heating, sensor Living room temperature, Target temp. &lt; 21.5 °C, output Heating, with the Enabled switch on and an Edit link." style="border: 1px solid #000;" />

#### Thermostat list

| Setting | What it does | Values |
|---|---|---|
| Refresh status | Reads the thermostat states again. | button |
| + Add | Opens the thermostat popup on the first free thermostat. | button |
| Status | The thermostat's state, read from the panel. | Normal, Activated, Lost, Unknown, N/A |
| Name | The thermostat's name. Edit it in the cell. | up to 23 characters |
| Mode | Heating or cooling. | Heating / Cooling |
| Details | The sensor, the target temperature (< for heating, > for cooling) and the output. | — |
| Enabled | Switches the thermostat on or off. A thermostat switched off stays in the list while it has a sensor or an output. | on / off |
| Edit | Opens the thermostat popup. | link |

#### Thermostat (popup)

**Remove thermostat** at the bottom clears the thermostat, unlinks its sensor and output and removes it from the list. A new thermostat starts switched on.

| Setting | What it does | Values |
|---|---|---|
| (switch in the popup header) | Turns the thermostat on or off. | on / off |
| Name | The thermostat's name. Required. | up to 23 characters |
| When | Under **IF**: the sensor that triggers the thermostat. | Not set, or a sensor |
| is below / is above | The threshold temperature. **is below** for Heating, **is above** for Cooling. | in the sensor's **Temperature units**, one decimal |
| Mode: | Under **THEN**. **Heating**: switches the output on when the temperature falls below the threshold. **Cooling**: when it rises above it. | Heating / Cooling |
| Output: | The output to switch. Only outputs with the **Remote control** or **Thermostat** definition are listed. Saving changes a **Remote control** output to **Thermostat** (Level), which removes it from users, groups, keypad utility keys and keyfob keys. When no thermostat uses it any more, it returns to **Remote control**. | Not set, or an output |

### Outputs (PGM)

Outputs have no menu page. The output popup opens from **Terminals**: **Assign function → Assign PGM output** on a free terminal, or **Output settings** on a terminal that already has an output. For a wireless output device (S8/S9 series Smart Socket, C8/C9 series SH AC plug), the same settings are in its **Configuration** popup on **Wireless**. The panel has up to 64 outputs.

Terminals that can be outputs: IO1–IO10 (except a 2-wire fire zone), BELL-, REL, the OUT terminal of **iO-LORA** expanders, I/O 1–8 of **iO-8** and **iO8-LORA** expanders, the S8/S9 series Smart Socket and the C8/C9 series SH AC plug.

#### Output popup

The title shows the output's name. **Reset I/O terminal** at the bottom (existing outputs only) asks to confirm, then frees the terminal. When you add an output, the app sets **Siren**, **Level**, a pulse time of 10, the first enabled area, and **CMS** and **Protegus2** on.

| Setting | What it does | Values |
|---|---|---|
| Name | The output's name. Required. | up to 23 characters |
| Definition | What drives the output. See **Output definitions** below. | 11 definitions |
| Type | **Level**: the output stays on until it is switched off. **Pulse**: it switches off after **Pulse time**. Shown for **Remote control** only; other definitions work as Level. | Level / Pulse |
| Pulse time | How long a pulse lasts. Shown for **Pulse**. | 0–9999 seconds |
| Need code in Keypad | A keypad asks for a user code before it switches this output. Shown for **Remote control** only. | on / off |
| Assign area | The areas the output follows. One area for **System state** and **Flash**; several for the sirens and **Strobe**. | enabled areas |
| Report | Turns reporting of this output on or off. Sets both boxes below. | on / off |
| CMS (Central monitoring station) | Reports the output switching on and off to the CMS. | on / off |
| Protegus2 | Reports the output switching on and off to Protegus2. | on / off |

!!! note
    Users, groups, call control, keypad utility keys and keyfob keys can switch only outputs with the **Remote control** definition. Thermostats accept **Remote control** and **Thermostat**; a thermostat changes a **Remote control** output to **Thermostat**. If you change an output's definition away from **Remote control**, the app asks to confirm, then removes it from the places where it no longer fits, scene actions included.

#### Output definitions

**Fire reset (inverted)**, **Siren (security)**, **Siren (fire)** and **Strobe** are described from their labels in the app.

| Definition | What it does | Extra settings |
|---|---|---|
| Siren | For a siren. Sounds on alarms in its areas. | Assign area (several) |
| Remote control | For external devices switched by users, by phone call, by keypad utility keys, keyfob keys and thermostats. | Type, Pulse time, Need code in Keypad |
| Fire sensor reset | Resets fire detectors after an alarm. | — |
| System state | Shows whether an area is armed, for example on an indicator LED. | Assign area (one) |
| Flash | On while the area is armed, pulsing when an alarm is triggered, off when disarmed. | Assign area (one) |
| Thermostat | Switched by a thermostat. | — |
| Buzzer | Repeats the keypad's sound signals. | — |
| Fire reset (inverted) | As **Fire sensor reset**, with the output state inverted. | — |
| Siren (security) | A siren for intrusion alarms only. | Assign area (several) |
| Siren (fire) | A siren for fire alarms only. | Assign area (several) |
| Strobe | For a strobe light. | Assign area (several) |

### User list

Menu **Users → User list**. The panel's users: their codes, cards, phone numbers, permissions and SMS notifications. Up to 1000 users, of whom up to 8 can be supervisors. The users are read from the panel when the page opens.

<img src="./protegus-app/sp5-users-list-desktop-content.webp" alt="Protegus2 app, SP5 User list page in a desktop browser. Summary cards: Total users 4/1000, Supervisors 1/8 with 7 of 8 available, App users 1, Inactive users 1. Below, a search box, a + Add user button, filter chips All, Supervisor, Standard, Temporary and Inactive, and four users. 1 Admin, Supervisor, Code and App, Not assigned, All areas, Active. 2 Sample user 1, Standard, Code and RFID, group Family, All areas, Active. 3 Sample user 2, Temporary, valid until 2026-12-31 14:00, Code, group Cleaning staff, area Home, Active. 4 Sample user 3, Standard, Code, group Family, Inactive. Each row has an Edit link." style="border: 1px solid #000;" />

!!! note
    The app won't save a user without at least one of a keypad code, an RFID card, a phone number or an email. It shows **Enter at least one authorization method: keypad code, RFID tag, phone number or email.**

#### Summary cards

| Field | Shows |
|---|---|
| Total users | Users in the panel, out of 1000. |
| Supervisors | Supervisors, out of 8, and how many are still available. |
| App users | Users with an email, connected to Protegus2. |
| Inactive users | Users switched to **Inactive**. |

#### User table

| Setting | What it does | Values |
|---|---|---|
| Search | Finds users by name, email or phone number. | text |
| + Add user | Opens the user popup with the lowest free user number. | button |
| All, Supervisor, Standard, Temporary, Inactive | Shows only users of that kind. | one at a time |
| No. | The user number. | 1–1000 |
| Name | The user's name, with their email or phone number, or a note such as **Valid until** a date or **Setup pending** (no code or card yet). | — |
| Profile | The user's profile. **Temporary** when a **Valid until** date is set. | Supervisor / Standard / Temporary |
| Credentials | How the user identifies. **App** means the user has an email. | Code, App, RFID |
| Groups | The user's groups. | group names, or Not assigned |
| Permissions | The areas the user can control; taken from the groups if the user is in any. | area names, or All areas |
| Status | Whether the user is active. | Active / Inactive |
| Edit | Opens the user popup. | link |

#### Edit user: General tab

The popup title is **Edit user:** and the user's name. The switch at the top makes the user **Active** or **Inactive**. **Delete user** at the bottom removes the user from the panel at the next **Write**. While a user is in a group, the group's permissions apply and individual permissions are locked on every tab except **SMS reporting**.

| Setting | What it does | Values |
|---|---|---|
| System profile | **Supervisor**: SMS and call control and user management, up to 8 users. **Standard**: access follows the assigned permissions. When you add a user, the app sets **Standard**. Changing a supervisor to **Standard**, or deleting them, turns off **Forward unknown SMS** and clears their **SMS reporting**. | Supervisor - SMS/call & user management / Standard - Regular user |
| Name | The user's name. | up to 51 characters |
| User number | Assigned automatically. **Change number** lets you pick any free number. | 1–1000 |
| Phone number | Used for call control and SMS. | up to 19 characters |
| Email | The user's email for the **Protegus2** app. A user with an email counts as an **App** user. | up to 55 characters |
| Keypad code | The user's code for keypads. | 4 digits, or 6 when **6-digit user code** is on (see **Keypads**) |
| RFID / Card number | The number of the user's card or tag. | up to 16 hex characters |

#### Edit user: Permissions tab

| Setting | What it does | Values |
|---|---|---|
| Allow arm | Under **Areas**. The user can arm the assigned areas. On for a new user. | on / off |
| Allow disarm | The user can disarm the assigned areas. On for a new user. | on / off |
| Assigned areas | The areas these permissions apply to. | enabled areas |
| Allow control | Under **Outputs**. The user can control outputs. | on / off |
| Assigned outputs | The outputs the user can control. Only outputs with the **Remote control** definition are listed. | outputs |

#### Edit user: Groups tab

<img src="./protegus-app/sp5-popup-user-groups.webp" alt="Protegus2 app, SP5 Edit user: Sample user 2 popup on the Groups tab, Active on. A note: Groups: Cleaning staff; permissions are inherited from the assigned groups and individual editing is locked. Assigned groups Cleaning staff, and a note that the permissions of all groups combine. Base permissions combined from all assigned groups: Areas Home, Outputs None, Schedule Cleaning, with an Edit groups link. Delete user, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

| Setting | What it does | Values |
|---|---|---|
| Assigned groups | The user's groups. The permissions of all groups combine: if any group allows an action, the user has it. Remove the user from all groups to set permissions individually. | enabled groups, up to 32 |
| Base permissions | The areas, outputs and schedules combined from the groups. **No restriction — always allowed** if no group has a schedule. | read-only |
| Edit groups | Opens **Users → Groups**. The user popup closes **without saving**. | link |

#### Edit user: Validity tab

| Setting | What it does | Values |
|---|---|---|
| Limit access to a time period | Off: permanent access. On: the user is active only between the dates below. | on / off |
| Valid from | The start of the user's access. | date and time |
| Valid until | The end of the user's access. The user's profile then shows **Temporary**. | date and time |
| Assigned to this user | Under **Access schedule**. The schedules that set when the user may control the system. With none, control is allowed at any time. Lists the schedules in use. While the user is in a group, this is locked and shows the groups' schedules. | schedules |
| During schedule | **Allow control**: the user may control the system only while an assigned schedule is active. **Deny control**: the user may not control it while the schedule is active. Applies to the areas, doors and outputs on the **Permissions** tab, wherever the panel identifies the user: a keypad or Protegus2 code, the phone number, a card or tag, an assigned keyfob. Control that doesn't identify the user, such as a keypad utility key used without a code, is not limited. | Allow control / Deny control |
| Open Schedules | Opens **Automation → Schedules**. The user popup closes without saving. | link |

#### Edit user: Call and SMS tab

| Setting | What it does | Values |
|---|---|---|
| Automatic control targets | Outputs switched automatically when the user calls the panel; needs the user's phone number. With none selected, the panel waits for a DTMF code. Areas can't be controlled this way. | outputs with the Remote control definition |
| Command replies (ACK) | Sends the user an SMS confirming the action after they control the system. | on / off |
| Forward unknown SMS | Supervisors only. Forwards SMS from unknown numbers to this user. | on / off |
| Greeting SMS on new user | Sends a welcome SMS when the user is added. The text is set in **System events → SMS texts → Greeting SMS**. | on / off |

#### Edit user: SMS reporting tab

Supervisors only. Choose which events this user receives by SMS. The words used in each SMS are set in **System events → SMS texts**.

With **Limited access**, a group of switches can be changed only if its page is **Read/Write**: **Zone alarms** follow **Areas and zones**, **PGM / outputs** follow **Devices & Interfaces**, **System events** follow **System events**. With **System events** set to **Hidden**, that group isn't shown and **SMS texts** is not a link.

| Setting | What it does | Values |
|---|---|---|
| Notify about | One choice for all groups below. **Custom** shows that the items differ; it can't be selected. | All events / Event only / Restore only / None / Custom |
| Zone alarms | **Event** and **Restore** SMS for the zones. **Customize per event** sets them per zone. | on / off |
| PGM / outputs | The same for outputs switching on and off. | on / off |
| System events | The same for system events. Events without a restore show —. | on / off |

### Groups

Menu **Users → Groups**. A group gives the same permissions to several users. Up to 32 groups.

<img src="./protegus-app/sp5-users-groups-desktop-content.webp" alt="Protegus2 app, SP5 Groups page in a desktop browser: a search box, a + Add group button and two groups. Family: All areas, outputs Garage gate and Garden lights, Arm/Disarm and Dial, 2 assigned users. Cleaning staff: Home, Arm/Disarm, 1 assigned user. Each row has an Edit link." style="border: 1px solid #000;" />

#### Group list

| Setting | What it does | Values |
|---|---|---|
| Search | Finds groups by name or permissions. | text |
| + Add group | Opens **Add groups**. | button |
| Name | The group's name. | — |
| Permissions summary | The group's areas, outputs, **Arm**/**Disarm** rights and **Dial**. | — |
| Assigned users | How many users are in the group. | number |
| Edit | Opens the group popup. | link |

#### Add groups (popup)

| Setting | What it does | Values |
|---|---|---|
| (tick box per group) | Tick a group to enable it. Unticking disables the group but leaves its users assigned; **Delete group** in the group popup removes it from users. | groups 01–32 |

#### Edit group: Permissions tab

The popup title is **Edit group:** and the group's name. Enter the **Group name** at the top (up to 23 characters). **Delete group** at the bottom disables the group and removes it from every user, without asking.

| Setting | What it does | Values |
|---|---|---|
| Allow arm | Under **Areas**. Members can arm the assigned areas. | on / off |
| Allow disarm | Members can disarm the assigned areas. | on / off |
| Assigned areas | The areas these permissions apply to. | enabled areas |
| Allow control | Under **Outputs**. Members can control outputs and doors. | on / off |
| Assigned outputs | The outputs members can control. Only outputs with the **Remote control** definition are listed. | outputs |

#### Edit group: Validity tab

<img src="./protegus-app/sp5-popup-group-validity.webp" alt="Protegus2 app, SP5 Edit group: Cleaning staff popup on the Validity tab. Validity period, optional for temporary groups: Limit access to a time period off, Valid from and Valid until empty. Access schedule: Assigned to this group Cleaning, Tue, Thu, 09:00 – 12:00; During schedule Allow control; a note that schedules are edited on the Schedules page and apply to every member of the group, with an Open Schedules link. Delete group, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

| Setting | What it does | Values |
|---|---|---|
| Limit access to a time period | Optional, for temporary groups. Off: permanent access. On: members are active only between the dates below. | on / off |
| Valid from | The start of access. A user in several groups gets the earliest start. | date and time |
| Valid until | The end of access. A user in several groups gets the latest end. | date and time |
| Assigned to this group | Under **Access schedule**. The schedules that set when members may control the system; they apply to every member. A user in several groups gets the schedules of all of them. With none, control is allowed at any time. | schedules |
| During schedule | **Allow control** or **Deny control** while an assigned schedule is active, for the group's areas, doors and outputs. A user in several groups is shown **Deny control** only if every group denies. | Allow control / Deny control |
| Open Schedules | Opens **Automation → Schedules**. The group popup closes without saving. | link |

#### Edit group: Call control tab

| Setting | What it does | Values |
|---|---|---|
| Automatic control targets | Outputs switched automatically when a member calls the panel. With none set, the panel answers and waits for a DTMF command. Areas can't be controlled this way. | outputs with the Remote control definition |

### Black list

Menu **Users → Black list**. Phone numbers, emails and RFID cards the panel rejects. Up to 40 entries.

<img src="./protegus-app/sp5-users-blacklist-desktop-content.webp" alt="Protegus2 app, SP5 Black list page in a desktop browser: a search box, a + Add button with a drop-down arrow and one entry: 01, Phone, +447700900999, with an Edit link." style="border: 1px solid #000;" />

#### Black list table

| Setting | What it does | Values |
|---|---|---|
| Search | Finds entries by identifier. | text |
| + Add | Adds an entry of the type chosen from its arrow. | Email / Phone / RFID |
| No. | The entry number. | 01–40 |
| Type | The kind of identifier. | Phone / Email / RFID |
| Blocked identifier | The blocked phone number, email or card. | — |
| Edit | Opens the entry popup. | link |

#### Add to black list / Edit black list entry (popup)

**Delete entry** at the bottom clears the entry.

| Setting | What it does | Values |
|---|---|---|
| Type | The kind of identifier. The panel checks it against phone numbers, emails and cards in any case; the type only sets how the app shows it. | Phone / Email / RFID |
| Blocked identifier | The phone number, email or card number to block. | up to 35 characters |

### System events

Menu **System events**. Turn each panel event on or off, set its Contact ID code and where it is reported, and edit the words used in SMS messages.

<img src="./protegus-app/sp5-panel-events-desktop-content.webp" alt="Protegus2 app, SP5 System events page in a desktop browser, Events tab: a search box and a table of 37 events sorted by CID code, from 14 Medical alarm with code 100 to 33 High voltage with 785. Each event has its Enable event, Report to CMS and Report to Protegus2 switches on, and Add text in the Event text column. An SMS texts tab is next to the Events tab." style="border: 1px solid #000;" />

#### Events tab

The events and their codes on a test panel are listed in the [appendix](#appendix-system-events-and-contact-id-codes). These events have no restore: Periodic test, Medical alarm, Panic alarm, Keyswitch Stay, Keyswitch Sleep, Partial Arm, Automatic Arm, STAY arm, SLEEP arm, Remote arm/disarm, Duress alarm and Auto arm failed.

| Setting | What it does | Values |
|---|---|---|
| Search | Finds events by name. | text |
| Number, Event name, CID code | The list is sorted by **CID code**. Click a header to sort by that column. | — |
| Number | The event number. | 01–37 |
| Event name | The event. | — |
| CID code | The Contact ID code reported for the event. Edit it in the cell. | 3 hex characters |
| Enable event | Turns the event on or off. | on / off |
| Report to CMS | Reports the event and its restore to the CMS. | on / off |
| Report to Protegus2 | Reports the event and its restore to Protegus2. | on / off |
| Event text | A text for the event. Firmware 1.00 doesn't use it. | up to 28 characters |

!!! note
    The **Periodic test** event is the same setting as the **Periodic test** switch on **CMS Reporting**. Which supervisors receive an event by SMS is set in **User list → Edit user → SMS reporting**.

#### SMS texts tab

The panel builds every SMS as the system name, an event word and the name of the zone, output, event or user. The name is added automatically, so there is nothing to set per zone or output.

<img src="./protegus-app/sp5-panel-events-sms-desktop-content.webp" alt="Protegus2 app, SP5 System events page in a desktop browser, SMS texts tab: an info box on how the panel builds each SMS, System name prefix Sample system, and a table of the 8 SMS words with an example message for each: Zone alarm alarm, Zone restore restore, Output turned on on, Output turned off off, Event event, Event restore event restore, Disarm disarmed by, Arm armed by. Below, the Greeting SMS box with Welcome to the Sample system." style="border: 1px solid #000;" />

| Setting | What it does | Values |
|---|---|---|
| System name prefix: | The **Object Name** from **System options**, added to every SMS. **Not set** if it is empty. | read-only |
| Zone alarm | The word for a zone alarm, followed by the zone's name. | up to 23 characters |
| Zone restore | The word for a zone restore, followed by the zone's name. | up to 23 characters |
| Output turned on | The word for an output switching on, followed by the output's name. | up to 23 characters |
| Output turned off | The word for an output switching off, followed by the output's name. | up to 23 characters |
| Event | The word for a system event, followed by the event's name. | up to 23 characters |
| Event restore | The word for a system event restore, followed by the event's name. | up to 23 characters |
| Disarm | The word for disarming, followed by the user's name. | up to 23 characters |
| Arm | The word for arming, followed by the user's name. | up to 23 characters |
| Greeting SMS | One message for the whole system, sent once to a new user if **Greeting SMS on new user** is on for them. No name is added. | up to 63 characters |

### Schedules

Menu **Automation → Schedules**. A schedule defines only a time: the days and hours when it is active, with optional holiday exceptions and a date range. What it does is set where it is used: **Access schedule** on users and groups, and the **Schedule** condition in **Scenes**. Up to 64 schedules.

Schedules follow the panel's clock, so set **Time Settings** in **System options** first.

<img src="./protegus-app/sp5-automation-schedules-desktop-content.webp" alt="Protegus2 app, SP5 Schedules page in a desktop browser, with the Automation menu open on the left. A note: a schedule defines time only, when it is active; you assign it and set what it does in Users / Groups and Scenes. A search box, a + Add schedule button and three schedules: Cleaning, Tue, Thu, 09:00 – 12:00, on; Evening lights, Every day, 19:00 – 23:00, on; Weekend, Sat–Sun, all day, off. Each has an Edit link." style="border: 1px solid #000;" />

#### Schedule list

Only schedules in use are listed. A schedule still at its factory settings counts as free.

| Setting | What it does | Values |
|---|---|---|
| Search | Filters the list by name. | text |
| + Add schedule | Opens the schedule popup on the first free schedule. If none is free, the app shows **All 64 schedules are in use. Remove a schedule first.** | button |
| Name | The schedule's name. Click the header to sort by name. | — |
| Schedule time | The days and the time, for example **Mon–Fri, 09:00 – 17:00** or **Every day, all day**. | — |
| Enable | Turns the schedule on or off for everything that uses it: users, groups and scenes. | on / off |
| Edit | Opens the schedule popup. | link |

#### Schedule popup

Opens from **Edit** and **+ Add schedule**. The title is **Schedule**, with the schedule's on/off switch beside it. A new schedule starts switched on, **Weekly**, Monday to Friday, 09:00 – 17:00, with no name. **Remove schedule** at the bottom (existing schedules only) asks to confirm, resets the schedule to its factory settings and removes it from every user, group and scene. The **Users / Groups** and **Scenes** links in the note open those pages; the popup closes without saving.

<img src="./protegus-app/sp5-popup-schedule-daterange.webp" alt="Protegus2 app, SP5 Schedule popup, switched on, with a note that a schedule defines time only and links to Users / Groups and Scenes. Schedule name Cleaning. Time &amp; recurrence: Repeat Weekly, Days Tuesday and Thursday, All day off, Time 09:00, End time 12:00. Holiday exceptions: Holidays Christmas 24 Dec – 26 Dec and New Year's Day 1 Jan, Holiday rule Skip when holiday, Set custom time off. Schedule condition open: Limit by date range on, Start date 01/09/2026, End date 30/06/2027. Remove schedule, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

| Setting | What it does | Values |
|---|---|---|
| (switch in the popup header) | Turns the schedule on or off. | on / off |
| Schedule name | Required. | up to 23 characters |
| Repeat | Under **Time & recurrence**. **Weekly**: on the selected days. **Daily**: every day. | Weekly / Daily |
| Days | The days of the week. Shown for **Weekly**; select at least one. | M T W T F S S |
| All day | Active all day. Hides **Time** and **End time**. | on / off |
| Time | When the schedule starts. | hh:mm |
| End time | When it stops. It must be later than **Time**: a schedule can't run over midnight. Otherwise the app shows **The end time must be later than the start time. For an overnight period, use two schedules, e.g. 22:00–23:59 and 00:00–06:00.** and won't save. | hh:mm |
| Holidays | Under **Holiday exceptions**. The holidays on which this schedule works differently, from **Automation → Holidays**, including disabled ones. If there are none, **Set up holidays** opens that page and the popup closes without saving. | holidays |
| Holiday rule | What the schedule does on the selected holidays. See **Holiday rules** below. Available once a holiday is selected. Selecting the first holiday sets **Skip when holiday**; removing them all sets **Holiday not used** and turns **Set custom time** off. | 5 rules |
| Set custom time | Shows a second **Time** and **End time**. On the selected holidays the schedule uses this time instead of its normal time; the same rule for **End time** applies. Available once a holiday is selected. | on / off; hh:mm |

**Schedule condition** is the collapsed section at the bottom.

| Setting | What it does | Values |
|---|---|---|
| Limit by date range | Restricts the schedule to the dates below. Outside them it is inactive even if enabled. | on / off |
| Start date | The first day. Required when the range is on. | date |
| End date | The last day; the schedule also works on this day. Required when the range is on; it can't be earlier than **Start date**. | date |

#### Holiday rules

A holiday switched off on **Holidays** is ignored by every schedule.

| Holiday rule | On the selected holidays, the schedule… |
|---|---|
| Holiday not used | Works as on any other day. |
| Skip when holiday | Is not active. |
| Additional when holidays | Is active on every selected holiday, as well as on its normal days. |
| Only on holidays | Is active on the selected holidays only, not on its normal days. |
| Only holidays and selected days | Is active only on the selected holidays that fall on its selected days of the week. |

#### Where schedules are used

| Where | What the schedule does there |
|---|---|
| **User list → Edit user → Validity**, under **Access schedule** | Sets when the user may control the system. |
| **Groups → Edit group → Validity**, under **Access schedule** | The same, for every member of the group. |
| **Scenes**, condition **Schedule** | Runs a scene when the schedule starts or stops. |

### Scenes

Menu **Automation → Scenes**. A scene lets the panel act on its own: **IF** its conditions are met, **THEN** it switches outputs or arms and disarms areas. Up to 32 scenes, each with up to 4 conditions and 3 actions.

<img src="./protegus-app/sp5-automation-scenes-desktop-content.webp" alt="Protegus2 app, SP5 Scenes page in a desktop browser: a search box, a + Add scene button and five scenes, each with its first trigger and action. Leak: warning light: Alarm (when area alarm) · Boiler room leak, then Turn ON · Garage light. Frost warning, switched off: Value lower than 5.0 · Living room temperature, then Turn ON · Garden lights. Evening lights: Schedule starts · Evening lights, then Turn ON · Garden lights. Garage follows Home: Arm · Home, then Arm · Garage. Gate by tag or SMS: RFID tag · 2. Sample user 1 and one more, then Pulse 5 s · Garage gate and one more. Each has an Enable switch and an Edit link." style="border: 1px solid #000;" />

#### Scene list

| Setting | What it does | Values |
|---|---|---|
| Search | Filters the list by name. | text |
| + Add scene | Opens the scene popup on the first free scene. If none is free, the app shows **All 32 scenes are in use. Remove a scene first.** | button |
| Name | The scene's name. Click the header to sort by name. | — |
| Trigger (IF) | The first condition, with **+1 more** and so on if there are more. | — |
| Action (THEN) | The first action, with **+1 more** and so on. | — |
| Enable | Turns the scene on or off. | on / off |
| Edit | Opens the scene popup. | link |

#### Scene popup

Opens from **Edit** and **+ Add scene**. The title is **Scene**, with the scene's on/off switch beside it. A new scene starts switched on, with one condition (**Zone**, **Alarm (when area alarm)**, no zone selected yet) and one action (the first **Remote control** output, **Turn ON**). **Remove scene** at the bottom (existing scenes only) asks to confirm and clears the scene.

<img src="./protegus-app/sp5-popup-scene-gate.webp" alt="Protegus2 app, SP5 Scene popup, switched on: Name Gate by tag or SMS. IF, Trigger when ANY of these conditions are met: When User is RFID tag, Specific user, 2. Sample user 1; OR When SMS received, OPEN GATE. THEN: Output Garage gate, Pulse, 5 s, When ends Do nothing; AND Output Garden lights, Turn ON, When ends Do nothing. + Add condition and + Add action buttons. Remove scene, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

*Example with **ANY**: one of the conditions is enough. The gate opens and the garden lights turn on when user 2 presents an RFID tag or when the SMS OPEN GATE is received.*

| Setting | What it does | Values |
|---|---|---|
| (switch in the popup header) | Turns the scene on or off. | on / off |
| Name | The scene's name. Required. | up to 23 characters |
| Trigger when | Under **IF**. **ALL**: the scene runs when all the conditions are met. **ANY**: when any one of them is. The conditions are joined by **AND** or **OR** to match. See **Momentary conditions** below. | ALL / ANY |
| + Add condition | Adds a condition. Each condition has **Remove**. | up to 4 |
| + Add action | Under **THEN**. Adds an action. All actions run, joined by **AND**. Each action has **Remove**. | up to 3 |

The app won't save a scene without a name, a condition and an action, or with a condition or action left incomplete. The message names it, for example **Condition 1: select at least one element or choose "Any (no filter)".**

A condition or action the app does not recognize is shown as **Unsupported condition (type …)** or **Unsupported action (mode …)** and is kept unchanged; you can only remove it.

#### Conditions

A condition reads as a sentence: **When** the source, **Match** and the elements, **is** the event, then a value if the event needs one.

| Setting | What it does | Values |
|---|---|---|
| When | The source of the condition. | Zone, Area, Output, Schedule, Sensors, User, System, SMS received |
| Match | For Zone, Area, Output, Schedule and Sensors. **Any one of** the selected elements, **All of** them, or **Any (no filter)**: any element, with no list to select. | Any one of / All of / Any (no filter) |
| Zones, Areas, Outputs, Schedules, Sensors | The elements to watch. Lists zones with a terminal, enabled areas, outputs with a terminal, schedules in use and the sensors on **Sensors**. An element that is no longer available shows **(not available)**, except an area: a disabled area is dropped from the condition when the scene opens. | one or more |
| Event | What must happen. See **Condition events** below. Not shown for **SMS received**. | depends on **When** |
| Value | For **Value more than** and **Value lower than**: the threshold, in the same unit as the sensor's **Min** and **Max**. These conditions react at once, without the sensor's **Delay**. For a delayed trigger, use **Low value start** or **High value starts**: they are the sensor's own **Min** and **Max** alarms, with its **Delay**. | one decimal, −3276.7 to 3276.7; default 20 |
| Time, min | For **No movement more than** and **No movement less than**. | 1–32767 min; default 30 |
| Match | For **RFID tag**: **Specific user** or **Any user**. | Specific user / Any user |
| User | For **Specific user**: the user, from the active users. If the users haven't been read yet, a **User number** box is shown instead. | 1–1000 |
| SMS text | For **SMS received**: the text that runs the scene. It works only when the SMS comes from a phone number in the user list; upper and lower case must match. | up to 23 characters |

**Momentary conditions.** Most conditions are states that last, such as **Not armed** or a zone in alarm. Six are momentary events: Area **AutoArm**, **AutoDisarm** and **Auto arm failed**, User **RFID tag** and **Unauthorized call**, and **SMS received**. With **ALL**, a scene with a momentary condition runs when that event happens while its other conditions are already met. A scene with two momentary conditions would need both events at the same moment, so in practice it never runs. With **ANY**, any one condition runs the scene, a momentary one included, as in the example below.

#### Condition events

| When | Events |
|---|---|
| Zone | Alarm (when area alarm), OK (restored), Open, Tamper alarm, Tamper restore, Bypass, Unbypass |
| Area | Arm, Disarm, Sleep, Stay, Not armed, Not disarmed, Not sleep, Not stay, AutoArm, AutoDisarm, Auto arm failed, No movement more than, No movement less than (movement means a trigger of a zone with the **Delay**, **Delay 2**, **Interior**, **Interior Stay**, **Instant** or **Instant Stay** definition) |
| Output | Output on, Output off |
| Schedule | Schedule starts, Schedule stops |
| Sensors | Alarm start, Alarm stop, Low value start, Low value ends, High value starts, High value restored, Value more than, Value lower than, Sensor lost, Sensor restore. The low and high events are the sensor's **Min** and **Max** alarms. |
| User | RFID tag, Unauthorized call |
| System | AC lost, AC restore, Battery lost, Battery restore, Bell missing, Bell restore, WiFi fail, WiFi restore, LAN fail, LAN restore, SIM fail, SIM restore |
| SMS received | no events; enter the **SMS text** |

#### Scene

<img src="./protegus-app/sp5-popup-scene-area-ends.webp" alt="Protegus2 app, SP5 Scene popup Garage follows Home: Trigger when ALL; When Area, Any one of, Home, is Arm. THEN Area Garage, Arm, with the When ends list open: Do nothing, Disarm (selected), Arm, Arm Sleep, Arm Stay, Force arm Away." class="trik-popup-img" style="border: 1px solid #000;" />

*Example with **ALL**: every condition must be met. Here there is one condition: when the **Home** area is armed, the **Garage** area is armed too; when the scene ends (Home is disarmed), **When ends** disarms Garage.*

| Setting | What it does | Values |
|---|---|---|
| Type | What the action controls. | Output / Area |
| Output / Area | The output or area. A scene can switch only outputs with the **Remote control** definition, not sirens or other outputs, and only those are listed. Only enabled areas are listed. If an action still names another output or a disabled area, for example in settings read from the panel, the box is left empty: choose one, or the app won't save the scene. | an output or area |
| Action | For an output: **Turn ON**, **Turn OFF**, **Pulse**, **Toggle**. For an area: **Disarm**, **Arm**, **Arm Sleep**, **Arm Stay**, **Force arm Away**. **Arm** works as a normal arming: if the area has Stay zones and no door is opened during the delay, it arms in Stay or Sleep. **Force arm Away** arms the area in Away whatever the other conditions. The panel doesn't run **Disarm**, or another area action that lowers protection, when the scene is started by a **Zone** condition or by **No movement more than** / **No movement less than**; the popup shows a note when **Disarm** is chosen. | see left |
| Pulse time, s | For **Pulse**. | 1–65535 s; default 5 |
| When ends | What to do when the scene ends, which is when its conditions are no longer met. A scene started by a momentary condition ends at once, so use **Pulse** or an area action with it. For an output: **Do nothing** or **Invert / repeat pulse**: after **Turn ON**, **Turn OFF** or **Toggle** the output goes to the opposite state; after **Pulse** the pulse is repeated. For an area: **Do nothing** or one of the area actions. | see left |

#### When something a scene uses is removed

The app updates the scenes by itself:

| Change | Effect on scenes |
|---|---|
| A zone's terminal is reset (**Reset I/O terminal**, removing an ATZ pair, a wireless device or a keypad) | The zone is removed from conditions. |
| An area is disabled | The area is removed from conditions and its actions are removed. |
| An output's terminal is reset, or its definition is changed from **Remote control** | Its actions are removed. A reset terminal also removes it from conditions; a changed definition doesn't. |
| A sensor is reset or detached | The sensor is removed from conditions. |
| A schedule is removed | The schedule is removed from conditions. |
| A user is deleted | An **RFID tag** condition for that user shows the user as not available. A user whose number changes is followed. |

!!! note
    If such a change leaves a condition with no elements, the condition stays in the scene. The scene can't be saved again until you select an element or remove the condition.

### Holidays

Menu **Automation → Holidays**. A holiday is a day or a range of days, once or every year, that schedules can treat differently (see **Holiday rules**). Up to 32 holidays.

<img src="./protegus-app/sp5-automation-holidays-desktop-content.webp" alt="Protegus2 app, SP5 Holidays page in a desktop browser: a search box, a + Add button and three enabled holidays. Christmas, 24 Dec – 26 Dec, Annual, assigned to Cleaning. New Year's Day, 1 Jan, Annual, assigned to Cleaning. Family trip, 3 Aug – 14 Aug 2026, not assigned. Each has an Edit link." style="border: 1px solid #000;" />

#### Holiday list

| Setting | What it does | Values |
|---|---|---|
| Search | Filters the list by name. | text |
| + Add | Opens the holiday popup on the first free holiday. If none is free, the app shows **All 32 holidays are in use. Remove a holiday first.** | button |
| Name | The holiday's name. Click the header to sort by name. | — |
| Details | The dates, with **Annual** if the holiday repeats every year. | e.g. 24 Dec – 26 Dec |
| Assigned to | The schedules that use the holiday. | schedule names, or — |
| Enable | Turns the holiday on or off. Off: it stays in the list and in its schedules, but they ignore it. | on / off |
| Edit | Opens the holiday popup. | link |

#### Holiday popup

Opens from **Edit** and **+ Add**. The title is **Holiday**. A new holiday starts enabled and not annual. **Remove holiday** at the bottom (existing holidays only) asks to confirm, clears the holiday and removes it from all schedules. A schedule left with no holidays gets **Holiday not used** and **Set custom time** off.

<img src="./protegus-app/sp5-popup-holiday-annual.webp" alt="Protegus2 app, SP5 Holiday popup: Name Christmas, Enabled on (Active in schedules, turn off to keep the entry but pause it), Annual on (Repeats every year, year is not stored), Start date December 24 and End date December 26, set as Month and Day. Remove holiday, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

<img src="./protegus-app/sp5-popup-holiday-dates.webp" alt="Protegus2 app, SP5 Holiday popup: Name Family trip, Enabled on, Annual off, Start date 03/08/2026, End date 14/08/2026. Remove holiday, Cancel and Save at the bottom." class="trik-popup-img" style="border: 1px solid #000;" />

| Setting | What it does | Values |
|---|---|---|
| Name | The holiday's name. Required. | up to 23 characters |
| Enabled | Active in schedules. Turn it off to keep the holiday but pause it. | on / off |
| Annual | Repeats every year; the year is not used. **Start date** and **End date** are then set as **Month** and **Day**. | on / off |
| Start date | The first day. Required. | a date from 2000 to 2255, or Month and Day |
| End date | The last day. Leave it empty for a one-day holiday. It can't be earlier than **Start date**, except for an annual holiday: its range may cross New Year, for example 24 Dec – 2 Jan. | as Start date |

### Event Log

Menu **Diagnostics → Event Log**. Reads the panel's event log (up to 5000 events) and shows it newest first. The app reads only when you press **Read**, and only the number of newest events you choose. You can also clear the log here.

<img src="./protegus-app/sp5-diagnostics-log-panel-desktop-content.webp" alt="Protegus2 app, SP5 Event Log page in a desktop browser after reading 100 events from a test panel: cards Alarm 2, Trouble 3, Arm / Disarm 6, Access 0, Communication 0 and Total events 32, all Today; the search box, Events to read 100, Read, Clear log, the category buttons, Export and Filter by dates; and the event list under the heading Today, 2026-12-07, with Time, Category, Event and Location / User columns, for example 10:10:09 Arm / Disarm Automatic area STAY, Area 2; 10:10:01 PGM Output OFF, PGM 1: SH AC Plug, Scene 1: Scene test 1; 10:10:00 Automation Schedule stopped, Schedule 1." style="border: 1px solid #000;" />

#### Event Log page

| Setting | What it does | Values |
|---|---|---|
| Alarm, Trouble, Arm / Disarm, Access, Communication, Total events | Cards at the top: how many of the read events happened today, per category and in total. | number |
| Search | Filters the read events by event, category, method, extra text and object names. | text |
| Events to read | How many of the newest events **Read** fetches. | 100, 500 or 1000; over USB also 2000 and 5000; default 100 |
| Read | Reads the events from the panel and shows the progress in %. Asks for the **Full access** (or **Limited access**) code, unless the configurator is connected with the factory code. You can open other pages while it reads. | button |
| Clear log | Asks for the **Full access** code, then deletes all events in the panel. | button |
| (category buttons) | Show only the chosen categories. Click again to remove one; with none chosen, all are shown. | Alarm, Alarm restore, Wireless, System, Trouble, Trouble restore, Arm / Disarm, Access, Automation, PGM, Communication, Door |
| Export | Saves the events shown as a CSV file (separated by semicolons). Not in the Android and iPhone apps. | button |
| (date button) | Shows only events from **Start date** to **End date**, or the last **Day**, **Week** or **Month**. **Filter** applies the dates; **Clear** removes them. | dates |

#### Event list

| Column | Shows | Values |
|---|---|---|
| Time | The time and date by the panel's clock. Events are grouped under date headings; today and yesterday are marked **Today** and **Yesterday**. | hh:mm:ss, yyyy-mm-dd |
| Category | The event's category. | as the category buttons |
| Event | The event, with any extra text from the panel under it. An event the app doesn't know is shown as **Event 0x…**. | text |
| Location / User | The objects of the event: areas, zones, outputs, users, keypads, wireless devices, sensors, schedules, scenes, holidays, expanders, thermostats, for example **Zone 3: Kitchen smoke**. An object with its default name shows only that, for example **Zone 3**. | — |
| (click a row) | Opens the details: **No.**, **Internal ID**, each object, **Method** (how the event was caused: keypad, RFID card, SMS, call, Protegus2, USB, automatic and others), **CID** (the Contact ID code) and **Additional info**. | — |

Click a column header to sort by it, again to reverse the order, and a third time to return to newest first. While the log is being read or cleared, **Write**, **Read** in the menu and the firmware update are not available.

## Appendix: system events and Contact ID codes

Factory default event codes, from the firmware design notes; a test panel showed the same codes. Each event can be turned on or off and have its code changed in **System events**.

| Event | Contact ID |
|---|---|
| Medical alarm | 100 |
| Fire alarm | 110 |
| Panic alarm | 120 |
| Duress alarm | 121 |
| Tamper alarm | 144 |
| High temperature | 158 |
| Low temperature | 159 |
| High humidity | 168 |
| Low humidity | 169 |
| AC fault | 301 |
| Low battery | 302 |
| Missing battery | 311 |
| AUX+ overcurrent | 312 |
| BELL+ overcurrent | 321 |
| Bell missing | 321 |
| RS485 device fault | 333 |
| Communication path lost | 358 |
| Fire loop trouble | 370 |
| Sensor fault | 380 |
| Wireless device lost | 381 |
| Wireless low battery | 384 |
| Antimasking alarm | 389 |
| Arm/disarm | 401 |
| Automatic Arm | 403 |
| Remote arm/disarm | 407 |
| Keyswitch arm/disarm | 409 |
| Zone/door opened | 426 |
| STAY arm | 441 |
| Keyswitch Stay | 442 |
| Keyswitch Sleep | 442 |
| Auto arm failed | 455 |
| Partial Arm | 456 |
| SLEEP arm | 480 |
| Zone bypassed | 570 |
| Periodic test | 602 |
| Low voltage | 784 |
| High voltage | 785 |
