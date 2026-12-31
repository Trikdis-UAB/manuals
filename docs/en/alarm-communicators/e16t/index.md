# Ethernet communicator E16T

<div style="text-align: center;">
  <img src="./image1.webp" alt="Front of the TRIKDIS E16T communicator, showing NETWORK, DATA, POWER, TROUBLE and LINE indicators. The bottom terminals are labelled + DC, - DC, TIP, RING, T-1 / IN1, R-1 / IN2, OUT, COM, A 485 and B 485; the power label states 10-18 V, 0.5 A Max." width="400">
</div>


##  Description 

Communicator E16T improves security control panels with telephone communicator for sending and managing events using a wired internet connection.

The communicator can transmit full event information to the receiver of the central monitoring station (CMS).

The communicator works with Protegus apps. With Protegus, users can control their alarms remotely and receive event notifications. The Protegus app works with all the security systems of other manufacturers to, which the E16T is connected. The communicator can send messages to the CMS and work with Protegus simultaneously.

The E16T is connected to the control panel telephone communicator by 2 wires to receive event messages transmitted by DTMF tones using Contact ID protocol.

### Features

**Connects to panel’s landline dialer:**

- Communicator can be connected to control panel’s landline dialer with 2 or 4 wires.

- When connected with 4 wires, the landline between the panel and communicator will be monitored.

Sends events to monitoring station receiver:

- Sends events to TRIKDIS software or hardware receivers that work with any monitoring software.

- Can send event messages to SIA DC-09 receivers.

- Connection supervision by polling to IP receiver every 30 seconds (or by user defined period).

- Backup channel, that will be used if connection with the primary channel is lost.

- When Protegus service is enabled, events are first delivered to CMS, and only then are sent to app users.

<img alt="Front of the TRIKDIS E16T communicator, showing NETWORK, DATA, POWER, TROUBLE and LINE indicators. The bottom terminals are labelled + DC, - DC, TIP, RING, T-1 / IN1, R-1 / IN2, OUT, COM, A 485 and B 485; the power label states 10-18 V, 0.5 A Max." src="./image1.webp" style="width:2.3622047244094486in;height:3.232283464566929in" />

**Works with Protegus app:**

- “*Push*” and special sound notifications informing about events.

- Remote system Arm/Disarm.

- Remote control of connected devices (lights, gates, ventilation systems, heating, sprinklers, etc.).

- Different user rights for administrator, installer and user.

**Notifies users:**

- Users can be notified about events with Protegus app.

**Controllable outputs and inputs:**

- 1 output, controlled via:

  - Protegus app.

- 2 inputs, selectable type: NC; NO; EOL.

**Quick setup:**

- Settings can be saved to file and quickly written to other communicators.

- Two access levels for configuring the device for CMS administrator and for installer.

- Remote configuration and firmware updates.

### Specifications 

| Parameter | Description |
|:---|----|
| Power supply voltage | 10-18 V DC |
| Current consumption | Up to 0,5 A |
| Ethernet connection | IEEE802.3, 10 Base-T, RJ45 socket |
| Data pack content | Contact ID format codes |
| Memory | Up to 100 messages |
| Inputs | 2, NC/​NO/​EOL 2,2 kΩ type |
| Output | 1 OC type, commutating voltage up to 30 V and current up to 0,15 A |
| Operating environment | Temperature from -10 °C to 50 °C, relative humidity - up to 80% at +20 °C |
| Dimensions | 88 x 62 x 25 mm |
| Weight | 80 g |

### Communicator elements 

1.  Light indicators.

2.  Frontal case opening slot.

3.  Terminal for external connections.

4.  USB Mini-B port for communicator programming.

5.  Ethernet connection RJ45 socket.


### Purpose of terminals 

| Terminal | Description |
|----|----|
| +DC | Power supply terminal (10-18 V DC positive terminal) |
| -DC | Power supply terminal (10-18 V DC negative terminal) |
| TIP | Terminal to connect with security control panel TIP terminal |
| RING | Terminal to connect with security control panel RING terminal |
| T-1 /​ IN1 | Terminal for monitoring the telephone line or an input terminal, selectable type: NC;​ NO;​ EOL |
| R-1 /​ IN2 | Terminal for monitoring the telephone line or an input terminal, selectable type: NC;​ NO;​ EOL |
| OUT | Output terminal (OC type), current up to 0,15 A |
| COM | Common terminal (negative) |
| A 485 | *RS485* bus A contact |
| B 485 | *RS485* bus B contact |

### LED indication of operation 

| Indicator | Light status | Description |
|-----------|--------------|-------------|
| NETWORK | Green solid | Communicator is connected to the Internet |
| NETWORK | Off | Not connected to the LAN |
| DATA | Yellow solid | There are unsent events in the buffer memory |
| DATA | Green blinkings | Messages are sent from the security control panel |
| POWER | Green blinkings | Power supply is on with sufficient voltage |
| POWER | Yellow blinkings | Power supply is not sufficient (≤11,5 V) |
| TROUBLE | Red solid | LAN connection problem |
| TROUBLE | Off | Works without problems |
| LINE | Green solid | The control panel “raised” the handset |

### Structural schematic with E16T usage 

<img alt="Block diagram: alarm panel to E16T Ethernet communicator to router to Internet. From the Internet, one arrow leads to the Protegus server and then a phone with Protegus software; another leads to a receiver and then monitoring software at a security company's monitoring station." src="./image4.webp" style="width:7.086805555555555in;height:2.975in" />

!!! note
    Before configuration, make sure you have all the necessary components:
    
    1.  USB Mini-B cable is required for configuration.
    
    2.  “CAT-5 Ethernet” cable (maximum 100 m in length).
    
    3.  At least 4 wired cable to connect communicator to the security alarm
        system.
    
    4.  Flat screwdriver.
    
    5.  User Manual for control panel to which Trikdis communicator will be
        connected.
    
    Missing components order separately from your local distributor.
## Quick configuration with *TrikdisConfig* software 

1.  Download configuration software TrikdisConfig from [www.trikdis.com](http://www.trikdis.com) ([direct download](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) and install it.

2.  Open the casing of the E16T with a flat-head screwdriver as shown below:

<img alt="Two drawings show a flat-head screwdriver inserted into the small slot at the upper edge of the E16T cover. A left-pointing arrow appears in the first drawing and a downward-pointing arrow beside the screwdriver in the second. A separate detail labels the USB Mini-B connector." src="./image5.webp" style="width:5.503937007874016in;height:1.4803149606299213in" />

3.  Using a USB Mini-B cable connect the E16T to the computer.

4.  Run TrikdisConfig. The software will automatically recognize the connected communicator and will open a window for configuration. /

5.  Click **Read [F4]** to read the communicator’s settings. If requested, enter the Administrator or Installer 6-digit code in the pop-up window.

Below we describe what settings need to be set for the communicator to begin sending events to the Central Monitoring Station and to allow the security control to be controlled with the Protegus app.

### Settings for connection with Protegus app 

**In the *“System Settings*” window:**

<img alt="TrikdisConfig E16T, System settings window. Callout 1 highlights Security panel model, set to INTERFACE DTMF." src="./image6.webp" style="width:7.090551181102362in;height:1.8937007874015748in" />

1.  Select **Security panel model** that will be connected to the communicator.

**In “Reporting” window “Protegus Service” tab:**

<img alt="TrikdisConfig E16T, Reporting window, PROTEGUS service tab. Callout 2 highlights the checked Enable connection box; callout 3 highlights the masked Service code field." src="./image7.webp" style="width:7.082677165354331in;height:1.779527559055118in" />

2. Check **Enable connection** in Protegus service checkbox.

2.  Change the **Service code** for logging in to Protegus, if you want to ask users to add it by adding the Protegus system in the application (factory default - 123456).

After finishing configuration, click the button **Write [F5]** and disconnect the USB cable.

!!! note
    For more information about other E16T settings in
    TrikdisConfig, see chapter 7 "TrikdisConfig windows description".
### Settings for connection with Central Monitoring Station 

**In “System settings” window:**

<img alt="TrikdisConfig E16T, System settings window. Callout 1 highlights Account number E102; callout 2 highlights Security panel model INTERFACE DTMF." src="./image8.webp" style="width:7.078740157480315in;height:1.8818897637795275in" />

1.  Enter **Account number** provided by the Central Monitoring Station (4 characters, 0-9, A-F. **Do not use FFFE, FFFF Object ID.**).

2.  Select **Security panel model** that will be connected to the communicator.

**In “Reporting” window settings for “Primary” channel:**

<img alt="TrikdisConfig E16T, Reporting window, CMS Reporting tab. Callouts 3-8 show Primary: Enable checked, Remote Host 0.0.0.0, Remote Port 0, TCP or UDP set to TCP, PING Time checked at 30, and a masked Encryption key. Callout 9 groups Backup settings: Enable checked, Remote Host 0.0.0.0, Remote Port 0, TCP, PING Time unchecked at 30, and a masked Encryption key. Callouts 10-14 show TCP protocol TRK03, Encryption enabled unchecked, a zero-filled DC-09 encryption key, and blank DC-09 receiver No. and DC-09 line No. fields." src="./image9.webp" style="width:7.082677165354331in;height:4.059055118110236in" />

3.  **Enable** – enable primary communication channel.

4.  **Remote Host** – enter the receiver’s IP address.

5.  **Remote Port** – enter receiver’s network port number.

6.  **TCP or UDP** – choose event transmission protocol (**TCP** or **UDP**) in which events should be sent.

7.  **PING Time** – PING signal transmission period.

8.  **Encryption key** – enter the encryption key that is set in the receiver.

9.  (Recommended) Configure the **Backup** Channel Settings.

10. **TCP protocol** – select which encoding protocol will be use: TRK (for TRIKDIS receivers), DC-09_2007 or DC-09_2012 (for universal receivers).

11. **Encription enabled** - if TCP protocol SIA DC09_2012 is selected, encryption can be enabled.

12. **DC-09 encryption key** – enter encryption key that is set in the receiver.

13. **DC-09 receiver No.** - enter receiver number.

14. **DC-09 line No**. – enter receiver line number.

!!! note
    If you have selected DC-09 message transmission encoding, in addition to
    the "Reporting" window, on the "Settings" tab, enter the object, line
    and receiver numbers.
**In “Reporting” window “Protegus Service” tab:**

<img alt="TrikdisConfig E16T, Reporting window, PROTEGUS service tab. Callout 15 highlights the checked Enable connection box; callout 16 highlights the masked Service code field." src="./image10.webp" style="width:7.082677165354331in;height:1.7677165354330708in" />

15. Select checkbox **Enable connection** to the PROTEGUS Cloud.

16. You can change the **Service code** for logging into Protegus if you want users to be asked to enter it when adding the system to Protegus app (default password - 123456).

After finishing configuration, click the button **Write [F5]** and disconnect the USB cable.

!!! note
    For more information about other E16T settings in
    TrikdisConfig, see chapter 7 "TrikdisConfig windows description".
## Installation and wiring 

### Schematics for wiring the communicator to the security control panel 

Following the provided schematics connect the communicator to the control panel.

<img alt="Wiring diagram: control panel to E16T. Power: AUX+ to + DC, AUX- to - DC. Telephone: RING to RING, TIP to TIP. Zone labelled 'keyswitch': ZNx to OUT, labelled output type 'Remote control'. A LAN cable connects to the E16T." src="./image11.webp" style="width:4.409448818897638in;height:2.547244094488189in" />

<img alt="Wiring diagram: SP231 to E16T. Power: AUX+ to + DC, AUX- to - DC. RS485 connection, up to 100 m: A 485 to A RS485, B 485 to B RS485. A LAN cable connects to the E16T." src="./image12.webp" style="width:4.283464566929134in;height:2.5551181102362204in" />

### Schematics for wiring inputs 

The communicator has two input terminals (IN1, IN2) for connecting NO, NC, EOL type circuits. Default input setting - NO. The input type can be changed in the TrikdisConfig window **Event summary**.

Connect the input according to the selected input type (NO, NC, EOL), as shown in the schemes below:

#### Normally open (NO)

<img class="wiring-diagram" alt="Input wiring schematic: normally open (NO) contact between COM and INx." src="./wiring-input-no.webp" width="265" height="231" />

#### Normally closed (NC)

<img class="wiring-diagram" alt="Input wiring schematic: normally closed (NC) contact between COM and INx." src="./wiring-input-nc.webp" width="267" height="231" />

#### Normally closed with 2,2k end-of-line resistor (EOL 2,2k)

<img class="wiring-diagram" alt="Input wiring schematic: NC contact with a 2,2k end of line resistor in series between COM and INx (EOL 2,2k)." src="./wiring-input-nc-eol.webp" width="304" height="282" />

#### Normally open with 2,2k end-of-line resistor (EOL 2,2k)

<img class="wiring-diagram" alt="Input wiring schematic: NO contact with a 2,2k end of line resistor in parallel between COM and INx (EOL 2,2k)." src="./wiring-input-no-eol.webp" width="265" height="339" />

### Connect LAN cable 

<img alt="Wiring diagram: LAN cable to E16T. An arrow shows the LAN plug entering the communicator's side socket." src="./image14.webp" style="width:2.8346456692913384in;height:2.3622047244094486in" />

### Schematic for wiring a relay and LED 

#### Relay

<img class="wiring-diagram" alt="Wiring diagram: E16T to a relay. +DC and OUT to the two relay coil terminals; the relay contacts are labelled NC, C and NO." src="./wiring-relay.webp" width="657" height="251" />

#### LED

<img class="wiring-diagram" alt="Wiring diagram: E16T to an LED. +DC through a 2k2 resistor to the LED, and the LED back to OUT." src="./wiring-led.webp" width="538" height="206" />

## Programming the control panel 

In order for the security panel to send events via the telephone communicator, it must be enabled and properly configured. Set the control panel telephone communicator according to the programming guide of security panel:

1.  Turn on the panel’s PSTN landline dialer.

2.  If the communicator is connected to the telephone line, enter the phone number - 1234. If the communicator is connected to the control panel RING / TIP terminal, enter any number of at least 2 digits.

3.  Choose DTMF mode.

4.  Select Contact ID communication protocol.

5.  Enter the panel’s 4 digit account number.

### Programming Honeywell Vista landline dialer 

Using the control panel’s keypad enter these sections and set them as described:

- \*41 – enter monitoring station receiver telephone number;

- \*43 – enter control panel’s account number;

- \*47 – set the Tone dial to [1] and enter the number of dial attempts;

- \*48 – use default setting, \*48 must be set to 7;

- \*49 – Split/Dual message. \*49 must be set to 5;

- \*50 – delay for sending burglary alarm events (optional). Default value is [2,0]. With it the event message transmission will be delayed for 30 seconds. If you want the message to be sent immediately, set [0,0].

**Exit programming mode**

When all required settings are set, it is necessary to exit programming mode. Enter \*99 in keypad.

#### Special settings for Honeywell Vista 48 panel 

If you want to use E16T communicator with Honeywell Vista 48 panel, set the following sections as described:

| Section | Data                             | Section | Data | Section | Data |
|:-------:|:---------------------------------|:-------:|:----:|:-------:|:----:|
|  \*41   | 1111 (receiver telephone number) |  \*60   |  1   |  \*69   |  1   |
|  \*42   | 1111                             |  \*61   |  1   |  \*70   |  1   |
|  \*43   | 1234 (panel account number)      |  \*62   |  1   |  \*71   |  1   |
|  \*44   | 1234                             |  \*63   |  1   |  \*72   |  1   |
|  \*45   | 1111                             |  \*64   |  1   |  \*73   |  1   |
|  \*47   | 1                                |  \*65   |  1   |  \*74   |  1   |
|  \*48   | 7                                |  \*66   |  1   |  \*75   |  1   |
|  \*50   | 1                                |  \*67   |  1   |  \*76   |  1   |
|  \*59   | 0                                |  \*68   |  1   |         |      |

When all required settings are set, it is necessary to exit programming mode. Enter \*99 in keypad.

## Remote control 

### Adding the security system to Protegus2 app 

With Protegus2 users will be able to control their alarm system remotely. They will see the status of the system and receive notifications about system events.

1.  Download and launch the Protegus2 application or use the browser version: [www.protegus.app](https://www.protegus.app).

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Get it on Google Play" style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Open Web App" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Download on the App Store" style="height:50px;">
      </a>
    </div>

2.  Log in with your user name and password or register and create new account.

!!! warning "Important"
    When adding the E16T to Protegus2 check if:

    1.  Protegus cloud is enabled. See chapter 6.4 "User reporting" window;

    2.  Power supply is connected ("POWER" LED illuminates green);

    3.  Registered to the network ("NETWORK" LED illuminates green).
3. Click “Add new system” and enter the *E16T*’s “*MAC*” number. This number can be found on the device and the packaging sticker. Click “Next”.

![Protegus2 app 'Scan QR code' page for adding a system: empty Unique ID/IMEI field, OR, a Scan QR Code button, the note 'Scan the QR code or fill in the text field.' and a drawing of the product label with its QR code highlighted. Buttons: Cancel, Next.](./protegus-app/e16t-add-system-qr-phone.webp){ .trik-mob-img }

4.  Enter the system “Name”. Click "Next".

![Protegus2 app 'Add new system' page: Name E16T, a Background colour circle and Time zone Europe/Vilnius. Buttons: Cancel, Next.](./protegus-app/e16t-add-system-details-phone.webp){ .trik-mob-img }

### Additional settings to arm/disarm the system using the control panel’s keyswitch zone 

!!! warning "Important"
    The control panel zone to which the E16T output OUT is connected to
    has to be set to keyswitch mode.
Follow the instructions below if the security control panel will be controlled with a E16T PGM output, turning on/off the control panel keyswitch zone.

1.  Click “**Continue**”.

![Protegus2 app page 'The system is not controlled remotely': a communicator drawing beside a puzzled person, 'What do you need to know!' and the note that the output must be connected to the security system input terminal and Protegus2 configured to arm or disarm the system. Button: Continue.](./protegus-app/e16t-add-system-indirect-phone.webp){ .trik-mob-img }

2. Enter “**Area name**”. Enable PGM output control using the Protegus2 application.
3. Select “**Pulse**” or “**Level**”, depending on how the keyswitch zone type is configured. If necessary, you can change the "**Pulse**" interval.

4.  Click “**Save**”.

![Protegus2 app 'Add new area' page: Area number 1, Area name Home, 'Autoarm this area when arming area' Not used, 'Autodisarm when disarming area' off, 'Control with Protegus2' on, Assigned Output PGM1, Pulse selected with Pulse interval in seconds 3, Level not selected. Buttons: Cancel, Save.](./protegus-app/e16t-add-system-area-phone.webp){ .trik-mob-img }

5. If there is another Area for the security system, then you need to click “**Click to add an area**”. Setting up the PGM output is similar to that described above.

6.  After completing the settings, click the “**Skip**” button.

![Protegus2 app 'Areas' page: area Home, 'Controlled with: PGM1', with a remove button; below it a plus button and 'Click to add an area'. Buttons: Skip, Next.](./protegus-app/e16t-add-system-area-list-phone.webp){ .trik-mob-img }

### Arming/disarming the alarm system with Protegus2

1.  In the “System Home Screen” window, click on the “Disarm” status icon.

2.  *Protegus2* will receive a message about a change in the status of the security system and the status icon will change its state.

![Protegus2 app home screen of the E16T system: Online, area Home with status Unknown and Arm and Disarm buttons.](./protegus-app/e16t-add-system-dashboard-phone.webp){ .trik-mob-img }

## Remote configuration 

!!! warning "Important"
    Remote configuration will work only when **E16T**:

    1.  Protegus **service** is enabled. The service activation is
        described in chapter 7.3 "Reporting" window;

    2.  Power supply is connected (POWER LED flashes green);

    3.  E16T connected to the Internet (LAN cable connected). The
        "NETWORK" indicator lights up green when there is a connection.
1.  Download TrikdisConfig from [www.trikdis.com](http://www.trikdis.com) ([direct download](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Make sure the E16T communicator is connected to the Internet and is enabled to Protegus service.

3.  Start the configuration program TrikdisConfig and the section **Remote Access** in the **Unique ID** field, enter the existing E16T MAC address (the MAC address is indicated on the stickers affixed to the underside of the communicator and the package).

<img alt="TrikdisConfig Remote access section. The Unique ID field and Configure button are outlined in red; a System Name field and Control button are also shown." src="./image27.webp" style="width:6.917322834645669in;height:0.952755905511811in" />

4. (Optional) In the **System name** field, enter the desired name for the E16T with this Unique ID. Press **Configure.**

2.  The communicator configuration window will open. Click the **Read [F4]** button to read the program for the E16T set parameters. If the *Administrator Code* Input window opens, enter the six-digit administrator code value. In order for the program to remember the code, check the box next to **Remember Password**.

3.  Set the necessary settings and when finished, click **Write [F5].**

## TrikdisConfig window description 

### *TrikdisConfig* status bar description 

After connecting the E16T and clicking **Read [F4], *TrikdisConfig*** will provide information about the connected device in the status bar:

<img alt="TrikdisConfig status bar for an E16T. It shows the Unique ID field, Status: done, Device: E16T, and fields for SN, BL, FW, HW, State and Admin role." src="./image28.webp" style="width:6.925196850393701in;height:0.6220472440944882in" />

| Object    | Description                                        |
|-----------|----------------------------------------------------|
| Unique ID | Device MAC number                                  |
| Status    | Operating condition                                |
| Device    | Device type (E16T should be shown)           |
| SN        | Device serial number                               |
| BL        | Bootloader version                                    |
| FW        | Device firmware version                            |
| HW        | Device hardware version                            |
| Status    | Connection to program type (via USB or remote)     |
| Admin     | Access level (shown after access code is approved) |

After pressing **Read [F4]**, the program will read and show the settings which are set in the ***E16T*.** Set the necessary settings according to the TrikdisConfig window descriptions given below.

### “System settings” window 

<img alt="TrikdisConfig E16T System settings window. General shows Account number E102, Test period enabled at 1440 min, and Security panel model INTERFACE DTMF. Ethernet settings shows DHCP checked, IP 192.168.1.118, mask 255.255.255.0, gateway 0.0.0.0, and DNS servers 8.8.8.8 and 8.8.4.4. Access shows masked administrator and installer codes, with only Reporting checked under installer permissions. Output shows OUT type Remote Control, OUT mode Level, and Pulse Time 10 s." src="./image29.webp" style="width:6.937007874015748in;height:4.05511811023622in" />

**“General” settings group**

- **Account number** – if the events will be sent to the CMS (Central Monitoring Station), enter the account number provided by the CMS (4 characters hexadecimal number, 0-9, A-F. **Do not use FFFE, FFFF Object ID.**).

- **Use security panel account ID** – if the checkbox is selected, the communicator will send events with the account ID entered in the panel instead of the value set in the **Account number** field.

- **Test period -** periodic test messages will be sent according to a time interval set in this section.

- **Security panel model** – enable/disable DTMF landline interface on the communicator.

**“Ethernet settings” settings group**

- **Internal MAC -** unique communicator identifier code.

- Select **Use DHCP** checkbox for communicator to register automatically to the network.

  - If automatic registration is unsuccessful, enter **Internal IP address**, subnet **Mask**, **Gateway** address and **DNS** service manually.

**“Access” settings group**

There are two access levels (administrator and installer) when configuring the E16T communicator:

- **Administrator code** - allows full access to the configuration (default code – 123456).

- **Installer code** - allows limited access for installer to the configuration (default code - 654321).

- **Allow installer to change** – the administrator can specify which settings the installer can change.

  - Account number;

  - Reporting;

  - Ethernet settings;

  - Event summary.

!!! note
    Administrator and installer codes must be in six-digit or Latin
    characters.
**“Output” settings group**

- **OUT type** - choose output operation type from list (Disabled, LAN OK, Communication Trouble, Remote Control)**.**

- **Inverted** - select checkbox if output function should be inverted.

- **OUT mode:**

  - **Pulse -** a status will take time as indicated in **Pulse Time** (pulse period in seconds) field.

  - **Level -** a status will change and remain the same until the next command.
- **Pulse time** – enter time the duration of the pulse, s.. OUT output will be triggered for the set time when the output mode is Pulse.

### “Reporting” windows 

**“CMS Reporting” tab**

<img alt="TrikdisConfig E16T Reporting window on the CMS Reporting tab. Primary and Backup are enabled; each shows Remote Host 0.0.0.0, Remote Port 0, TCP, and a masked encryption key. Primary PING Time is enabled at 30; Backup PING Time is unchecked. Settings shows TCP protocol TRK03 and MCI slave address 1. In SIA IP settings, Encryption enabled and Use time stamp are unchecked." src="./image30.webp" style="width:6.940944881889764in;height:4.051181102362205in" />

The communicator sends messages to the monitoring station via a wired internet (IP) connection.

Messages can be sent via the primary or backup channel. The backup communication channel will be used when the primary communication channel is interrupted.

Messages to the monitoring station are transmitted with encryption and password protection. To receive and transmit messages to the monitoring program, a TRIKDIS receiver is required:

- For connection over IP – software receiver IPcom Windows/Linux, hardware IP/SMS receiver RL14 or multichannel receiver RM14.

**“Primary” settings group**

- **Enable** – if the checkbox is selected, the main channel for sending event messages to the CMS (central monitoring station) is activated.

- **Remote Host** – enter the domain or IP address of the receiver.

- **Remote Port** – enter the network port number of the receiver.

- **TCP or UDP** – select in which protocol (TCP or UDP) the events should be sent.

- **PING Time** – enable and set time between signals in minutes (required for communication control).

- **Encryption key** – 6-digit message encryption key. The key written to the communicator must match the receiver’s key.

**“Backup” settings group**

Enable the backup channel mode to send events via backup channel if connection via primary channel is lost. Backup channel settings are same as described above.

**“Settings” settings group**

- **TCP protocol** – select in which protocol the events should be sent.

  **“SIA IP parameter” settings group**

Settings can be changed, when the DC-09_2007 or DC-09_2012 encoding for universal receivers is selected in the TCP protocol field.

- **Encryption enabled** – if the DC09_2012 TCP protocol is selected, then encryption can be enabled.

- **DC09-2012 encryption key** – indicates the encryption key.

- **DC09-2012 receiver No**. – receiver’s number is indicated.

- **DC-09 line No.** – specify the receiver line number.

- **Use time stamp –** the time will be included in the message if the field is checked.

<img alt="TrikdisConfig E16T Reporting window, PROTEGUS service tab. Enable connection is checked, and the Service code field is masked." src="./image31.webp" style="width:6.940944881889764in;height:1.7716535433070866in" />

**“Protegus service” tab** **“Protegus service” settings group**

- **Enable connection** - enable Protegus service, E16T will be able to exchange data with Protegus app and to be remotely configured via ***TrikdisConfig*.**

- **Service code -** 6-digit code for connecting to the Protegus app (default - 123456). If the Service code is changed, you will need to enter it, when adding the communicator to Protegus.

### “Event Summary” windows 

<img alt="TrikdisConfig E16T Event Summary window. Inputs IN 1 and IN 2 each have Contact ID 132 and Type NO, with Zone No. 001 and 002 respectively; Alarm and Restore are checked for both. The listed internal events—Transmission of the message failed, Periodic test report, System reset, Low Battery, and Battery Restore—have Contact IDs 350, 602, 305, 302, and 302. Their Enable boxes are unchecked. The first four rows are set to Event; Battery Restore is set to Restore." src="./image32.webp" style="width:6.940944881889764in;height:4.051181102362205in" />

This window allows you to enable, disable, and change internal messages and input messages from the device. Turning off the internal message in this window will not send it regardless of other settings.

Additional sensors can be connected to the communicator inputs. When the sensor is triggered, the communicator sends an event notification. The login is assigned a Contact ID code, which will be sent to the CMS and Protegus.

The event Contact ID codes that will be sent to the CMS and to the Protegus, when the event occurs will be indicated by ticking the checkbox.

**“Input description” settings group**

- **Partition** – enter the partition number.

- **Contact ID** – enter the event code or leave the default value. Upon entering the event, the event code will be sent to Protegus and CMS.

- **Zone No. –** enter the zone number and it will be sent in messages.

- **Type** – select input types (NO, NC, EOL).

- **Enable / Alarm** – select **Alarm** to receive report when event occurs.

- **Enable / Restore** – select **Restore** to receive report when input line will restore.

**“Internal event description” settings group**

- **En** – checked event fields where messages will be sent to CMS and Protegus.

- **E/R** – choose what type of event will be sent when input is triggered – **Event** or **Restore**.

- **Contact ID** - enter the event code or leave the default value. Upon entering the event, the event code will be sent to Protegus and CMS.

- **Partition** – enter the partition (area) number that will be sent when an internal event occurs and the system is restored.

- **Zone** – enter the zone number that will be sent when an internal event occurs and the system is restored.

### Reset factory settings 

To restore the communicator’s factory defaults, you need to click the **Restore** button in the TrikdisConfig window.

<img alt="TrikdisConfig Default settings section. The Restore button is outlined in red above the Unique ID field." src="./image33.webp" style="width:6.937007874015748in;height:1.062992125984252in" />

## Test communicator performance 

When configuration and installation is complete, perform a system check:

1.  Check that the power is on.

2.  Check the network connection (the NETWORK indicator lights up in green).

3.  Generate an event:

- by arming/disarming the system with the control panel keypad;

- triggering a zone alarm when the security system is armed.

1.  Make sure that the event arrives to the Central Monitoring Station and/or is received in the Protegus application.

2.  To test communicator inputs, trigger them and make sure you receive the correct event.

3.  To test the communicator outputs, activate them remotely and check their operation.

4.  If the security control panel will be controlled remotely, arm/disarm the security system remotely by using the Protegus app.

## Manual firmware update 

!!! note
    When the communicator E16T is connected to TrikdisConfig,
    the program will automatically offer to update the device's firmware if
    updates are present. Updates require an internet connection. Antivirus
    software, firewall or strict access to internet settings can block the
    automatic firmware updates.
E16T firmware can also be updated or changed manually. After an update, all previously set settings will remain unchanged. When writing firmware manually, it can be changed to a newer or older version. To update:

1.  Run ***TrikdisConfig**.*

2.  Connect the E16T via USB Mini-B cable to the computer or connect to the E16T communicator remotely.

- If a newer firmware version exists, the software will offer to download the newer firmware version file.

1.  Select the menu branch **Firmware**.

2.  Press **Open firmware** and select the required firmware file. If you do not have the file, the newest firmware file can be downloaded by <u>registered users</u> from [www.trikdis.com](http://www.trikdis.com) , under the download section of the E16T communicator.

    <img alt="TrikdisConfig E16T Firmware window. It shows the Open firmware file field, Open firmware button, checked Preserve settings box, Update (F12) button and a progress bar at 0%." src="./image34.webp" style="width:6.937007874015748in;height:3.0866141732283463in" />

3.  Press **Update [F12]**.

4.  Wait for the update to complete.

## Safety requirements 

The Ethernet communicator should be installed and maintained by qualified personnel.

Prior to installation, please read this manual carefully in order to avoid mistakes that can lead to malfunction or even damage to the equipment.

Disconnect the power supply before making any electrical connections.

Changes, modifications or repairs not authorized by the manufacturer shall void your rights under the warranty.

<img alt="Crossed-out wheeled bin symbol (WEEE), indicating the device must be disposed of separately from household waste." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Please act according to your local rules and do not dispose of your unusable alarm system or its components with other household waste.
