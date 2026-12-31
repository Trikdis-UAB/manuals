# GATOR Cellular Gate Controller

<div style="text-align: center;">
  <img src="./image1.webp" alt="GATOR gate control unit with NETWORK, DATA, POWER and TROUBLE indicators on the front, an antenna connector on top and a screw terminal block along the bottom." width="400">
</div>


##  Description 

Cellular gate controller can remotely control automatic gates and other equipment.

Users can control controller with Protegus2 application, telephone calls and SMS messages. The controller can recognize up to 7 administrator and 1000 user telephone numbers. A user control schedule and counter for how many times a specific user can control the system can be set for the controller. The Cellular controller can send SMS messages informing when inputs and outputs are activated and restored (the text of the SMS messages is customizable). The controller is capable of sending event messages to the receiver of a security company. Connecting a WiFi (W485) or Ethernet (E485) module to the controller can send event messages and control the controller over a wireless or wired internet without using SIM card mobile data. By connecting the RF- LORA transceiver, you can connect the iO8-LORA wireless expander (1 pc.) and iO-LORA wireless expanders (up to 8 pcs.) to the GATOR controller. RFID readers connected to the iO-LORA wireless expansion modules can control up to 8 PGM outputs (GATOR controller program version from 2.13). One iO-LORA expander with an RFID reader controls only one PGM output.

### Features

**Remote control**

- With Mobile/Internet application *Protegus2*.

- With SMS messages.

- With phone call.

**Messages for users**

- Sends messages about events to the *Protegus2* application or with text SMS messages.

**Messages for the safety company**

- Sends event information in Contact ID codes to TRIKDIS software and hardware receivers, which work with any monitoring software.

- Can simultaneously send event messages to the receiver of the safety company and work with the *Protegus2* app.

- If connection with the main receiver is lost, the messages are automatically sent to a backup receiver.

**Inputs and outputs**

- 2 inputs (IN), of selectable type: NO; NC; EOL.


- 2 universal inputs/outputs. Mode of operation is set as either input or output.

- 1 output (OUT) - relay.

- With the iO-LORA expander you can additionally add one input and one PGM output (relay). In total, you can add 8 iO- LORA expanders (add up to 8 additional inputs and 8 PGM outputs).

- Additional inputs and outputs can be added using the iO8 or iO8-LORA expander. One iO8 or iO8-LORA expander module can be added to the GATOR controller.

**Settings and installation**

- Quick and easy installation.

- Addition of new users and deletion of existing users can be done with the Protegus2 app (when logged in with administrator rights), SMS message, TrikdisConfig software.

- Device can be configured either by connecting a USB Mini-B cable or remotely with the TrikdisConfig software.

- Remote updating of firmware.

- Two access levels for configuring the device, for the installer and for the administrator.

### Specifications

| Parameter | Description |
|-----------|-------------|
| 2G Cellular modem frequencies | 850 /​ 900 /​ 1800 /​ 1900 MHz |
| LTE modem frequencies: EU (Europe) LA (Latin America) | LTE-FDD: B1/​B3/​B5/​B7/​B8/​B20/​B28 LTE-FDD: B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Power supply voltage | 9-32 V DC 12-24 V AC |
| Current consumption | 100 mA |
| Inputs | 2, selectable type: NC, NO, EOL=10 kΩ |
| Universal inputs/​outputs | 2, can be set either as input IN with type: NC, NO, EOL=10 kΩ, or output OUT (open collector (OC) 50 mA) |
| Output | 1, relay, 1 A 30 V DC, 0,5 A 125 V AC |
| Unsent events memory | Up to 60 events |
| Event log memory | Up to 5000 events |
| Users who receive messages and have permission to control | 7 |
| Users who have permission to control | 1000 |
| Operating environment | Temperature from –20 °C to +50 °C, relative humidity – up to 80% at +20 °C |
| Dimensions | 92 x 62 x 26 mm |
| Weight | 80 g |

### Controller elements

1.  Light indicators.

2.  Frontal case opening slot.

3.  USB Mini-B port for controller programming.

4.  Terminal for external connections.

5.  Nano-SIM card slot.

6.  Cellular antenna SMA connector.

<img alt="GATOR controller elements. Left photo: 1 Light indicators; 2 Frontal case opening slot. Right photo: 3 USB Mini-B port for controller programming; 4 Terminal for external connections; 5 Nano-SIM card slot; 6 Cellular antenna SMA connector." src="./image4.webp" style="width:4.606299212598425in;height:2.7874015748031495in" />

### Purpose of terminals 

| **Terminal** | **Description** |
|----|:---|
| AC/​+DC | Power terminal (9-32 V DC positive;​ 12-24 V AC) |
| AC/​-DC | Power terminal (9-32 V DC negative;​ 12-24 V AC) |
| 1 IN | 1<sup>st</sup> input, of selectable type NO, NC, EOL (factory setting: NO) |
| 2 IN | 2<sup>nd</sup> input, of selectable type NO, NC, EOL (factory setting: Disabled) |
| COM | Common terminal |
| 3 I/​O | Input/​output (factory setting: Disabled) |
| 4 I/​O | Input/​output (factory setting: Disabled) |
| NC | Relay terminal NC |
| C | Relay terminal C |
| NO | Relay terminal NO |
| A RS485 | Contact A of *RS485* bus |
| B RS485 | Contact B of *RS485* bus |

### LED indication of operation 

| Indicator | Light status | Description |
|-----------|--------------|-------------|
| NETWORK | Green solid | Connected to Cellular network |
| NETWORK | Yellow blinking | Indication of Cellular signal strength from 0 to 5. Sufficient strength is 3. |
| DATA | Green solid | Message is being sent |
| DATA | Yellow solid | There are unsent event messages in the data buffer |
| POWER | Green blinking | The power supply voltage is sufficient |
| POWER | Yellow blinking | The power supply voltage is insufficient |
| POWER | Red and yellow blinking | Configuration mode is on |
| TROUBLE | Off | No operation problems |
| TROUBLE | 1 blink | No SIM card inserted |
| TROUBLE | 2 blinks | The PIN code of the SIM card is incorrect |
| TROUBLE | 3 blinks | Unable to connect to Cellular network |
| TROUBLE | 4 blinks | Unable to connect to GATOR or to the primary IP receiver |
| TROUBLE | 5 blinks | Unable to connect to the backup IP receiver |
| TROUBLE | 6 blinks | Internal clock is not set |
| TROUBLE | 7 blinks | The power supply voltage is insufficient |

If the LED indication is not working, check the power supply and connections.

!!! note
    Before beginning installation, make sure that you have the necessary
    components:
    
    1.  USB Mini-B type cable for configuration.
    
    2.  Cable consisting of at least 4 wires for connecting the controller.
    
    3.  Flat-head 2,5 mm screwdriver.
    
    4.  External Cellular antenna if reception is weak in the area.
    
    5.  Activated nano-SIM card (can have turn off PIN code requests).
    
    6.  Instruction manual for the automatic gate to which the Cellular gate controller is about to be connected.
    
    Order the necessary components separately from your local retailer.
### Cellular gate controller *GATOR* standard packing list 

|  \- | Cellular gate controller GATOR   | 1 pc.  |
|----:|-----------------------------------|--------|
|  \- | Cellular antenna                       | 1 pc.  |
|  \- | Resistor 10 kΩ                    | 3 pcs. |
|  \- | Double-sided adhesive tape (5 cm) | 1 pc.  |
|  \- | Screw                             | 2 pcs. |

## Wiring schematics for the Cellular gate controller 

### Fastening 

1.  Remove the top lid. Pull out the plug part of the terminal block.

2.  Remove the PCB board.

3.  Fasten the base of the case in the desired place using screws.

4.  Reinsert the board and the terminal block.

5.  Screw the Cellular antenna in.

6.  Insert the nano-SIM card.

7.  Close the top lid.

<img alt="Two fastening drawings. Left: the PCB retaining tab is circled, with an arrow pointing left for removal. Right: two screw holes in the case base are circled." src="./image5.webp" style="width:3.4645669291338583in;height:1.7716535433070866in" />

<img alt="A nano-SIM card is shown moving in the arrow direction into the slot on the controller PCB." src="./image6.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

### Schematic for connecting the power supply 

Using wires, connect the controller according to the schematic shown below.

<img alt="Wiring diagram: power supply and gate control to GATOR. Power: ~230 V through FU 125 mA, 250 V to a ~230 V/16 V, 10 VA, 50 Hz transformer; its secondary connects to AC/+ DC and AC/- DC. An alternative DC power supply is labeled 9-32 V, 0,2 A. Gate control: 5 OUT C and NO contacts, rated 1 A / 30 V DC or 0,5 A / 125 V AC." src="./image7.webp" style="width:4.0in;height:2.8464566929133857in" />

### Schematics for connecting inputs 

The controller has four inputs IN (two of which are universal and can operate either as inputs or outputs) for the connection of various alarm sensors. These inputs can operate in NC, NO, EOL modes. Connect the inputs according to the set input type (NC, NO, EOL) as is shown in the schematics bellow:

<img alt="Four input circuits from COM to INx. Normally open (NO): NO contact; Short - Alarm, Open - Restore. Normally closed (NC): NC contact; Short - Restore, Open - Alarm. Normally closed with 10k End of line resistor (EOL): NC contact and series 10k resistor; Short - Alarm, Open - Alarm, 10k - Restore. Normally open with 10k End of line resistor (EOL): NO contact and parallel 10k resistor; Short - Alarm, Open - Alarm, 10k - Restore." src="./image8.webp" style="width:5.417322834645669in;height:1.7007874015748032in" />

### Schematic for connecting the relay 

Above is the schematic for connecting the relay when the controller is connected to a DC power source. Using the terminals of the relay, it is possible to remotely control (turn on/off) various electric devices. The I/O terminal of the controller must be set to an output (OUT) mode.

<img alt="Wiring diagram: GATOR to external relay. GATOR AC/+DC and xI/O connect to the relay coil; the relay provides NC, C and NO contact terminals." src="./image9.webp" style="width:2.4645669291338583in;height:0.8740157480314961in" />

### Schematic for connecting an automatic gate opener to the controller 

<img alt="Wiring diagram: gate control unit to GATOR through relay K1. Power: gate 24 V to GATOR AC/+ DC, 0 V to AC/- DC. Gate status: gate OUT and N to the K1 coil; K1 contact between GATOR 1 IN and COM. Gate control: gate COM to GATOR 5 OUT C, gate IN to 5 OUT NO." src="./image10.webp" style="width:3.8858267716535435in;height:2.6692913385826773in" />

All wiring should be done with the power supply disconnected. / The purposes and voltages of the automatic gate opener‘s terminals are described in detail in the automatic gate‘s manual. / The automatic gate‘s IN, COM terminals are used for controlling the gates. / The automatic gate has a gate state output (OUT) that shows when the gates are closed and when they are open. The gate‘s state output can be a voltage output or a relay output. In the schematic, relay K1 is connected to a voltage automated gate output. There is voltage (~230V) between the voltage outputs OUT and N of the automated gates when the gates are open. The intermediate relay K1 is turned on when the gates are open and it activates the controller‘s 1IN input. The state of the controller‘s 1IN input gives precise information about the state of the gates (when the gates are closed and when they are open).

### Schematic for connecting for RFID reader (Wiegand 26/34) 

Configuring controller with an RFID Reader is described in chapter 5.3. “IN/OUT” window”.

Schematic for connecting of single RFID reader to GATOR controller.

<img alt="Wiring diagram: one Wiegand 26/34 RFID reader with keypad and an Exit button to GATOR. DC supply 9-16 V, 0,5 A to AC/+ DC and AC/- DC. Reader: R red (+U) to AC/+ DC, G green (D0) to 1 IN, W white (D1) to 2 IN, B black (GND) to COM. Exit button between COM and 3 I/O. Gate control on 5 OUT C and NO, rated 1 A / 30 V DC or 0,5 A / 125 V AC." src="./image11.webp" style="width:4.590009842519685in;height:3.9033409886264216in" />

In the TrikdisConfig program, it should be noted that one RFID reader and the "**Exit**" button will be used. When by pressing the “**Exit**” button, the 5OUT output of the controller will be activated for the set pulse duration. When the “**Exit**” button is not connected to the controller, then it is not necessary to mark the field “**IO3** **as exit button**”.

<img alt="TrikdisConfig Gator, IN/OUT window. Under Tag reader settings, Wiegand reader mode is set to Single Reader and IO3 as exit button (5 OUT) is checked." src="./image12.webp" style="width:7.086614173228346in;height:2.594488188976378in" />

Schematic for connecting of two RFID readers to GATOR controller.

<img alt="Wiring diagram: entry and exit Wiegand 26/34 RFID readers with keypads to GATOR. DC supply 9-16 V, 0,5 A to AC/+ DC and AC/- DC. Both readers: R red (+U) to AC/+ DC and B black (GND) to COM. Entry reader G green (D0) to 1 IN, W white (D1) to 2 IN; exit reader G to 3 I/O, W to 4 I/O. Gate control on 5 OUT C and NO, rated 1 A / 30 V DC or 0,5 A / 125 V AC." src="./image13.webp" style="width:4.830009842519685in;height:3.9000076552930882in" />

When connecting two RFID readers to the controller, it should be noted in the TrikdisConfig program that two RFID readers will be used.

<img alt="TrikdisConfig Gator, IN/OUT window. Under Tag reader settings, Wiegand reader mode is set to Dual Reader." src="./image14.webp" style="width:7.086614173228346in;height:2.4448818897637796in" />

### Schematic for connecting the W485 WiFi module 

Controller firmware version from 1.06. / The *W485* module sends messages to the CMS (Central Monitoring Station) and to *Protegus2* apps using a WiFi internet router. When WiFi connectivity is available, the controller sends event messages via the *W485* module. When WiFi connectivity is disrupted, the controller sends messages via GPRS. When WiFi connectivity is re-established, the controller returns to sending messages via *W485*. / Configuration of the *W485* WiFi module to work with the controller is described in chapter 5.4. “Modules” window”. / You do not need a SIM card, when using the *W485* with the controller*.*

<img alt="Wiring diagram: GATOR to W485. Power supply 10-28 V DC, 0,5 A: positive to GATOR AC/+ DC and W485 + DC; negative to GATOR AC/- DC and W485 - DC, joined at junction dots. RS485 connection up to 100 m: GATOR A 485 to W485 A 485, B 485 to B 485." src="./image15.webp" style="width:3.141732283464567in;height:2.1496062992125986in" />

### Schematic for connecting the E485 “Ethernet” module 

Controller firmware version from 1.06. / The *E485* sends messages to the CMS (Central Monitoring Station) and to *Protegus2* apps using a wired internet connection. Using the *E485* with controller, CMS and *GATOR* messages are sent over wired Internet and mobile Internet is not used. If a wired internet connectivity is disrupted, the controller sends messages via the mobile Internet. When the wired Internet connectivity is re-established, controller starts sending messages via *E485*. / Configuration of the *E485* module to work with the controller is described in chapter 5.4. “Modules” window”. / You do not need a SIM card, when using the *E485* with the controller*.*

<img alt="Wiring diagram: GATOR to E485. Power supply 10-28 V DC, 0,5 A: positive to GATOR AC/+ DC and E485 + DC; negative to GATOR AC/- DC and E485 - DC, joined at junction dots. RS485 connection up to 100 m: GATOR A 485 to E485 A 485, B 485 to B 485." src="./image16.webp" style="width:3.141732283464567in;height:2.1496062992125986in" />

### Schematic for connecting of the iO-LORA expander with RFID reader 

Firmware version of the GATOR controller from 2.13.

Connect the RF-LORA transceiver to the GATOR controller. After that, you can use the iO-LORA expander, to which the RFID reader (Wiegand 26/34) is connected. The RFID reader controls the PGM output of the iO-LORA expander, to which it is connected.

<img alt="Wiring diagram: GATOR to RF-LORA and iO-LORA expanders. Shared DC supply 9-16 V, 0,5 A: GATOR AC/+ DC to RF-LORA + DC, AC/- DC to - DC; A RS485 to A RS485, B RS485 to B RS485. RF-LORA wireless connection to iO-LORA, up to 5000 m; modules 1* through 8* are shown, each with a 9-16 V supply. On iO-LORA 1*, Wiegand 26/34 RFID reader R red (+U) to +DC, B black (GND) to -DC, G green (D0) to D0, W white (D1) to D1. Exit button between COM and IN; gate control on C and NO, rated 2 A / 230 V AC." src="./image17.webp" style="width:7.086805555555555in;height:5.251388888888889in" />

Launch TrikdisConfig. Connect GATOR via USB Mini-B cable to the computer or remotely. Press the **Read [F4]** button and the TrikdisConfig program will display the current controller settings. If requested, enter the Administrator or Installer 6-digit code in the pop-up window. Select "**iO-LORA controller**" from the "**Modules**" list. In the "**Serial No.**" field, enter the serial number of the device.

<img alt="TrikdisConfig Gator Modules screen. The selected row lists iO-LORA controller as the Module; the Serial No. field is highlighted for entry." src="./image18.webp" style="width:7.086614173228346in;height:1.3700787401574803in" />

In the "**IN/OUT**" list, the "**EXIT button**" must be specified for the "**6 IN**" input. When the "**Exit**" button is pressed, the iO-LORA "**7 OUT**" output is activated for the set pulse duration.

<img alt="TrikdisConfig Gator IN/OUT screen. In Input/Output settings, the Function field for 6 IN shows Exit butt; 7 OUT is set to Output with Type Pulse and a 3-second pulse." src="./image19.webp" style="width:7.086614173228346in;height:2.283464566929134in" />

In the "**Users**" list, specify the number of the RFID card, the user's name, enable the permission to control the PGM output, specify the PGM output (which will be controlled by the user), the code. After completing the settings, click **Write [F5]**. Wait until the process of updating the controller settings is finished. Click "**Disconnect**" and disconnect the USB cable.

<img alt="TrikdisConfig Gator User list screen. A highlighted user row has E-mail address, Phone/RFID, Name and Code fields filled in, En checked, and output 7 checked." src="./image20.webp" style="width:7.086614173228346in;height:2.9015748031496065in" />

Activate PGM output with RFID card/code. Press the "**Exit**" button (the PGM output must activate for the set pulse duration).

### Schematic for connecting of the iO8, iO8-LORA expander 

The *GATOR* controller can be connected to an *iO8* or *iO8-LORA* expander to increase the number of inputs (IN) and outputs (OUT). One *iO8* or *iO8-LORA* expansion module can be connected to the controller. / *iO8* expander connection diagram.

<img alt="Wiring diagram: GATOR to iO8. Power supply (10-28 V DC, 0,5 A): positive to GATOR AC/+ DC and iO8 + DC; negative to GATOR AC/- DC and iO8 - DC, joined at junction dots. RS485 connection (up to 100 m): GATOR A RS485 to iO8 A, GATOR B RS485 to iO8 B." src="./image21.webp" style="width:3.346673228346457in;height:2.1333377077865268in" />

iO8-LORA expander connection diagram.

<img alt="Wiring diagram: GATOR to RF-LORA and wirelessly to iO8-LORA. GATOR to RF-LORA: AC/+ DC to + DC, AC/- DC to - DC, A RS485 to A 485, B RS485 to B 485. DC power supply (9-16 V, 0,5 A) joins the first two connections at junction dots. RF-LORA to iO8-LORA: wireless connection up to 5000 m. Separate 9-16 V supply to iO8-LORA +DC and -DC." src="./image22.webp" style="width:5.936678696412948in;height:1.94667104111986in" />

## Quick set up of the controller 

!!! note
    The controller comes factory pre-configured to work. A call from any
    phone to controller's SIM card number will turn on the 5 OUT relay
    output for 3 (three) seconds. The controller can be installed without
    any additional configuration if such operation mode is acceptable.
1.  A nano-SIM card must be inserted into the controller. Turn off PIN code requests for the card before inserting it into the controller.

2.  Connect a power source to the controller (see 2 “Wiring schematics for the Cellular gate controller”).

3.  Turn on the power for the controller. This should trigger the following controller LED indications:

- The “POWER” indicator should blink green;

- The “NETWORK” indicator should be green solid and blink yellow.

The default settings allow control by anyone who calls the phone number of the SIM card inserted into the controller.

If you want to allow only particular people to control the controller, send an SMS command with user phone numbers, who are authorized (example SMS command: ***SETU 123456 +370xxxxxxxx#Peter#peter@trikdis.com**).* After receiving such command, controller will react only to the phone numbers on the list. The controller will ignore incoming phone calls from other numbers.

!!! note
    If you wish to alter the default settings or turn on other functions of
    the controller, refer to chapter 5 “Setting parameters”.
## Remote control 

### Control with phone call 

!!! note
    The first one to call (or send an SMS to) the controller will become the
    system administrator and will be the only one who can administer and
    control the controller with SMS commands.
Call the number of the SIM card inserted into the controller. The controller automatically rejects the call and turns on the *5 OUT relay output* for *3 (three)* seconds. Default settings allow anyone who calls the number of the SIM card inserted into the controller to control.

### Control with phone keyboard 

Controller answers and allows to control the outputs with a phone call the user is allowed to control several outputs OUT:

1.  Call the controller’s SIM card number. The controller will accept the call.

2.  Using the phone keyboard, dial the control command (command examples can be found in the table **DTMF control commands**).

#### DTMF control commands (does not work with GV17_2E70, GV17_2S70 modules)

| DTMF code | Function | Description |
|-----------|----------|-------------|
| OUTPUT*STATE# | Output control | Output control command (turn on/turn off; turn on/turn off for pulse time). OUTPUT – number of the controlled output. STATE – control command: 0 – turn off output; 1 – turn on output; 2 – turn off output for pulse time; 3 – turn on output for pulse time; (output pulse time can be set using the TrikdisConfig program, in the Input/Output settings table) # - control command end symbol. E.g. (turn on output 5): 5*1# E.g. (turn on input 4 for pulse time): 4*3# |
| # | Command end symbol | If you made a mistake writing a command, dial # and enter the control command again. |

### Control using *Protegus2* Cloud 

With Protegus2 cloud users will be able to control controller remotely. They will also be able to see the system state and receive all system event messages.

1.  Download and launch the Protegus2 app or use the browser version of Protegus2 at [www.protegus.app](https://www.protegus.app).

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

2.  Log in with your user name and password or register and create a new account.

!!! warning "Important"
    When adding the controller to Protegus2 app:

    1.  The Protegus service must be turned on. Turning on the
        service is described in chapter 5.5 ""IP reporting" window";

    2.  The power supply must be turned on (“POWER” LED must blink green);

    3.  Must be registered in to network (“NETWORK” LED must be green solid
        and blink yellow).
3. Choose “**Add new system”**.

<img alt="Protegus2 app side menu with Add new system highlighted." src="./image27.webp" style="width:2.7559055118110236in;height:2.5826771653543306in" />

4. Enter the controller “Unique ID (IMEI)” number found on the product or on the packaging sticker. Press “**Next**”.

<img alt="Protegus2 Scan QR code screen. The Unique ID/IMEI field, the QR code on an example product label, and the Next button are highlighted; a Scan QR code button is also available." src="./image28.webp" style="width:2.7559055118110236in;height:4.606299212598425in" />

5. Enter the system name. Press "**Next**".

<img alt="Protegus2 Add new system screen. Name is set to Gator, Time zone shows Europe/Kaliningrad, and Next is highlighted." src="./image29.webp" style="width:2.7559055118110236in;height:2.7598425196850394in" />

6. Press “**Skip**”.

<img alt="Protegus2 System added successfully screen. It offers Personalize to change default names and highlights Skip to change them later." src="./image30.webp" style="width:2.7559055118110236in;height:3.8464566929133857in" />

7. Wait 1 minute.

<img alt="Protegus2 Gator system screen showing Online status and an Output5 control tile. A banner says the system may take up to 1 minute to become fully operational." src="./image31.webp" style="width:2.7559055118110236in;height:2.405511811023622in" />

8. Activate the PGM output by clicking on the "**Output5**" icon.

<img alt="Protegus2 Gator system screen showing Online status, with the Output5 control tile highlighted." src="./image32.webp" style="width:2.7559055118110236in;height:2.0in" />

### Adding a Widget on your phone 

The gate control Widget can be placed on your phone‘s home screen. The controller must be registered to Protegus2 cloud. Log in to Protegus2 app on your phone. Close the Protegus2 window.

Touch the screen with your finger and hold. A settings bar will appear.

1.  Press “**Widgets**”**.**

<img alt="Android home screen editing view. Callout 1 highlights Widgets in the bottom settings bar." src="./image33.webp" style="width:2.7559055118110236in;height:3.02755905511811in" />

Find Protegus2 in the settings bar.

2. Select “Protegus2”.

<img alt="Android widget picker. Callout 2 highlights the Protegus 2 widget group." src="./image34.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

3. Click on “**Switch** **Protegus2**”.

<img alt="Android widget picker showing Protegus 2 widgets. Callout 3 highlights the Switch Protegus 2 widget." src="./image35.webp" style="width:2.7559055118110236in;height:3.0708661417322833in" />

4. Select “**Gator Output5**” controller output.

5.  Click on “**ADD WIDGET**”.

<img alt="Protegus widget output selection screen. Callout 4 marks the selected Gator Output5 option; callout 5 highlights ADD WIDGET." src="./image36.webp" style="width:2.7559055118110236in;height:2.2755905511811023in" />

6. An icon will appear on the phone‘s screen.

<img alt="Callout 6 marks the Output5 power-button widget in the Protegus 2 widget picker. Below it, Switch Protegus 2 is shown as a 1 x 1 widget." src="./image37.webp" style="width:2.7559055118110236in;height:3.1141732283464565in" />

7. Return to the home screen. Press the icon.

<img alt="Phone home screen with callout 7 around the gray Output5 power-button widget, beside the Protegus 2 app icon." src="./image38.webp" style="width:2.7559055118110236in;height:1.6456692913385826in" />

A circle that shows when the PGM is turned on will appear on the screen.

<img alt="Phone home screen with the gray Output5 widget beside the Protegus 2 app icon. A large white circle with a gray power button and a small refresh symbol appears below." src="./image39.webp" style="width:2.7559055118110236in;height:2.8818897637795278in" />

8. When the controller is connected to the automatic gate with gate state indication, the icon will show the state of the open/closed gates.

<img alt="Phone home screen with callout 8 around the Output5 widget, whose power button is green." src="./image40.webp" style="width:2.7559055118110236in;height:1.5393700787401574in" />

### Adding users on your phone 

| Launch Protegus2 application on your phone. Log in with your user name and password. 1. Press “Settings”. |  |
|-----------------------------------------------------------------------------------------------------------|--|
| Press “System configuration”. |  |
| Press “Users”. |  |
| Press “Add new user”. |  |
| Enter the user's e-mail address. Enter the user's name. Enter the user's phone number. Select the PGM output that will be controlled by the user. Press “Add user”. |  |
| A new user appears in the user list. Click “Back” to return to the main window. |  |

### Control with SMS messages 

Control the relay output OUT5 with these SMS commands:

> #### OUTPUT5 xxxxxx ON
>
> #### OUTPUT5 xxxxxx OFF
>
> #### OUTPUT5 xxxxxx PULSE=002

| xxxxxx | 6-symbol administrator password. (default code – 123456). |
|----|----|
| ON | Turn on output. |
| OFF | Turn off output. |
| PULSE=ttt | Turn on output for a specified time. “ttt” is pulse time in seconds. |

You can control other outputs with SMS, but first they need to be turned on in TrikdisConfig.

SMS control command list

| Command | Data | Description |
|---------|------|-------------|
| OUTPUTx | ON | Turn on output. “x” – output number. E.g.: OUTPUT5 123456 ON |
| OUTPUTx | OFF | Turn off output. “x” – output number. E.g.: OUTPUT5 123456 OFF |
| OUTPUTx | PULSE=ttt | Turn on output for a period of time. “ttt” is pulse time in seconds, from 1 to 999. E.g.: OUTPUT5 123456 PULSE=002 |

### Configuration with SMS messages 

1.  **Changing the administrator’s password**

For safety reasons, change the default administrator password. Send an SMS message of this format:

#### PSW 123456 xxxxxx

| 123456 | Default administrator password.      |
|--------------|--------------------------------------|
| xxxxxx | New 6-symbol administrator password. |

1.  **Allow only authorized users to control the system**

You can allow only specific people to control the system. From an administrator’s phone, send SMS messages with the users’ phone numbers and names:

#### SETU xxxxxx +PHONENO#NAME#EMAIL

| xxxxxx  | 6-symbol administrator password. |
|---------------|----------------------------------|
| PHONENO | User’s phone number.             |
| NAME    | User’s name.                     |
| EMAIL   | User’s e-mail.                   |

Once the first number is added to the controller’s user phone list, the controller will react only to phone calls from the numbers on the list. The controller will ignore calls from other numbers.

1.  **Give administrator rights to another user**

You can give administrator rights to other people. They will receive system information messages and will be able to add users. Send an SMS message of this format:

#### SETA xxxxxx Nox=+PHONENO#NAME#EMAIL

| xxxxxx | 6-symbol administrator password. |
|----|:---|
| Nox | x – administrator’s number in the list. (If you write **1**, you will transfer your administrator rights to another user.) |
| PHONENO | administrator’s phone number. |
| NAME | administrator’s name or e-mail. |
| EMAIL | administrator’s e-mail. |

SMS configuration command list

| Command | Data | Description |
|---------|------|-------------|
| INFO |  | Request information about the controller. The response will include: controller type, IMEI number, Cellular signal strength, power voltage magnitude, software version, serial number, date and time. E.g.: INFO 123456 |
| ASKI |  | Input status inquiry. E.g.: ASKI 123456 |
| ASKO |  | Output status inquiry. E.g.: ASKO 123456 |
| SETA | NoX=phoneno#name#email | Add administrator to list (administrator number from 1A to 7A). Adds the phone number, name and e-mail to the specified line. The number must be separated from the name with a hash (#). The number must start with “+” and the international code. / E.g.: SETA 123456 No3=+37061234567#John#john_M@trikdis.com |
| SETA | NoX=DEL | Deletes phone number and name from the specified line. / E.g.: SETA 123456 No2=DEL |
| SETU | phoneno#name#email | Add new user (user number from 11 to 1010). Adds the phone number, name and e-mail to the list. The number must be separated from the name with a hash (#). The number must start with “+” and the international code. / E.g.: SETU 123456 +37061234567#Peter#peter@trikdis.com |
| DELU | phoneno | Delete user with specified phone number. E.g.: DELU 123456 +37061234567 |
| DELU | name | Delete user with specified name. E.g.: DELU 123456 Peter |
| SETB | Email/phoneNo | Add entry into black-list (e-mail; phone No.). / E.g.: SETB 123456 john_S@trikdis.com / E.g.: SETB 123456 +37060123456 |
| DELB | ALL | Delete all black-list. E.g.: DELB 123456 ALL |
| DELB | Email/phoneNo | Delete a particular entry from the black list (for e-mail field small and capital letters are important). / E.g.: DELB 123456 john_S@trikdis.com / E.g.: DELB 123456 +37060123456 |
| RESET |  | Restart the controller. E.g.: RESET 123456 |
| PSW | New password | Change password. E.g.: PSW 123456 654123 |
| TXTA | Object name | Set object name. E.g.: TXTA 123456 House |
| TXTE | N1= / …… / N5= | Set SMS text about input or output activation. N1…N5 is the number of the contact on the terminal block. / E.g.: TXTE 123456 N1=Alarm in the living room |
| TXTR | N1= / …… / N5= | Set SMS text about input or output recovery. N1…N5 is the number of the contact on the terminal block. / E.g.: TXTR 123456 N5=Relay turn off |
| SETD | IDx=yy | Set inactivity time for input “x”. “yy” is inactivity time in minutes, from 0 to 2880. When the input is activated, the controller will send a notification and will not react to any further circuit disruptions during the set inactivity time. If 0 is entered, inactivity will be turn off. E.g.: SETD 123456 ID1=30 |
| RESD | IDx | Resets inactivity time for input “x”, if the countdown has started. / E.g.: RESD 123456 ID1 |
| TIME | YYYY/MM/DD, / HH:mm:ss | Set date and time. / E.g.: TIME 123456 2025/05/09,10:03:00 |
| RDR | PhoneNO#SMStext | Forwards the SMS text to the specified number. / E.g.: RDR 123456 +37061234567#Refill account by 10EUR |
| HELLO | ON | Enable the function of informing a new user by SMS message about his addition to the GATOR controller via the Protegus2 app or SMS message. / E.g.: HELLO 123456 ON |
| HELLO | OFF | Disable the function of informing a new user by SMS message about his addition to the GATOR controller via the Protegus2 app or SMS message. / E.g.: HELLO 123456 OFF |
| NATH | ON | Enable the "Not authorized" operating mode without changing any other parameters. / E.g.: NATH 123456 ON / If the controller controls multiple PGM outputs, the SMS will be as follows (activates “Not authorized” and the specified PGM outputs, and deactivates the rest): / E.g.: NATH 123456 ON=5,7,22 |
| NATH | OFF | Disable the "Not authorized" mode. / E.g.: NATH 123456 OFF |
| UUSD | *UUSD code# | Sends UUSD code to mobile operator. Operator specified UUSD codes are for checking or refilling the SIM card’s balance and for similar operations. / E.g.: UUSD 123456 *245# |
| CONNECT | Protegus=ON | Connect to Protegus cloud. E.g.: CONNECT 123456 PROTEGUS=ON |
| CONNECT | Protegus=OFF | Disconnect from Protegus cloud. E.g.: CONNECT 123456 PROTEGUS=OFF |
| CONNECT | APN=Internet | APN name. E.g.: CONNECT 123456 APN=INTERNET |
| CONNECT | USER=user | APN user. E.g.: CONNECT 123456 USER=User |
| CONNECT | PSW=password | APN password. E.g.: CONNECT 123456 PSW=password |
| CONNECT | Code=password | Change Protegus Cloud login password. / E.g.: CONNECT 123456 Code=123456 |

## Setting parameters <span id="5-setting-parameters-using-trikdisconfig-software"></span>

If the default settings are not enough, change them in the Protegus app or in TrikdisConfig. What each setting does is described once; where a section has a Protegus app | TrikdisConfig switch, it gives the steps for both tools, with the app’s names where they differ. Settings and actions available in only one tool are marked.

=== "Protegus app"

    **Before you configure in the app.** The controller must be online and added to Protegus2 (see [Control using Protegus2 Cloud](#43-control-using-protegus2-cloud)), and its firmware must be 2.08 or later: with older firmware the app says the version is not supported and shows no **Read** button.

    1. Open the system in the Protegus app and go to **Settings → Advanced settings**. The first time, the app warns that wrong settings can stop the system working; confirm to go on.
    2. Tap **Read** to load the controller’s settings. If the controller does not use the default administrator code, the app asks for the access code.
    3. Change the settings, then go back to **Advanced settings** and tap **Write** to save them to the controller. **Write** is shown only to users who may change advanced settings, and the administrator code and the **Cloud access code** must have 6 characters each.

    The card at the top shows the controller’s Unique ID (IMEI), type (GV17_xxxx), serial number, bootloader version and firmware version. The app shows only the settings that the controller’s firmware supports.

    ![Protegus app, Advanced settings for the GATOR: device card with Unique ID, GV17_2200, serial 000123, boot 2.02 and firmware 2.16; Read and Write buttons; menu items System options, IN/OUT, Modules, IP Reporting, Users, System events and Event log.](./protegus-app/gator-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    With TrikdisConfig you can change the controller’s settings according to the program window descriptions below.

    1.  Download the configuration software TrikdisConfig from [www.trikdis.com/lt](http://www.trikdis.com/lt) ([direct download](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) and install it.

    2.  Using a flat-head screwdriver, remove the controller’s lid as shown below:

        <img alt="Three drawings, left to right: hold the controller and insert a flat-head screwdriver into the lid slot; move the screwdriver downward to release the lid; locate the USB Mini-B connector." src="./image47.webp" style="width:5.905511811023622in;height:1.562992125984252in" />

    3.  Connect the controller to a computer using a USB Mini-B cable.

    4.  Launch the configuration software TrikdisConfig. The program will automatically recognize the connected device and will automatically open the controller configuration window.

    5.  Click **Read [F4]** to see current controller parameters. If prompted, enter administrator’s or installer’s code in the pop-up window.

    !!! note
        The button **Read [F4]** will make the program read and show the
        settings currently saved on the device. / The button **Write [F5]**
        will save the settings made in the program to the device. / The button
        **Save [F9]** will save the settings into a configuration file. You
        can upload the saved settings to other devices later. This allows to
        quickly configure multiple devices with the same settings. / The button
        **Open [F8]** will allow to choose a configuration file and open saved
        settings. / If you want to revert to default settings, click on the
        "**Restore**" button at the bottom left of the window.

### TrikdisConfig status bar 

After connecting the controller to the TrikdisConfig software, the software will show information about the connected device in the status bar:

<img alt="TrikdisConfig status bar showing the IMEI/Unique ID field, Status: reading done, Device: GV17_2200, serial number field, BL: 2.02, FW: 2.16, State field, and USB connection." src="./image48.webp" style="width:7.086614173228346in;height:0.6614173228346457in" />

| Name           | Description                                               |
|----------------|-----------------------------------------------------------|
| IMEI/​Unique ID | The device’s IMEI number                                  |
| State          | Operational state                                         |
| Device         | Device type (must show GV17_xxxx)                   |
| SN             | Device’s serial number                                    |
| BL             | Launcher version                                          |
| FW             | Device’s firmware version                                 |
| HW             | Device’s hardware version                                 |
| State          | Type of connection with the software (with USB or remote) |
| Role           | Access level (shown after access code is approved)        |

When the button **Read [F4]** is clicked, the program will read and show the settings currently saved on the controller. With TrikdisConfig, adjust the required settings according to the program window descriptions below.

### System options <span id="52-system-options-window"></span>

=== "Protegus app"

    Open **Advanced settings → System options**. The settings are on five pages: **System general**, **Periodical test**, **SIM**, **Time zone** and **SMS Acknowledgements**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System options, System general: Account No. 0000, System name GV17, Time synchronization GSM modem, Enable SMS time synchronization off, Own SIM number greyed out, Administrator code masked, Text language Baltic, Hang-up after 0 s, Modem reboot Disabled." src="./protegus-app/gator-system-general-phone.webp" /><span class="trik-mob-pair__caption">System general</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System options, Periodical test: Enable Test off, Test period 1 day(s) 0 h, Enable Start test at on, Start test at 13:35, Test SMS text Periodical test, To mobile application on." src="./protegus-app/gator-system-periodicaltest-phone.webp" /><span class="trik-mob-pair__caption">Periodical test</span></span>
    </span>

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System options, SIM: Preferred carrier empty, Sim card PIN masked, APN internet, Use automatic APN on, Login and Password empty." src="./protegus-app/gator-system-sim-phone.webp" /><span class="trik-mob-pair__caption">SIM</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, System options, Time zone: Enable time zone on, Time zone +2 h 0 min, Daylight saving time on." src="./protegus-app/gator-system-timezone-phone.webp" /><span class="trik-mob-pair__caption">Time zone</span></span>
    </span>

    ![Protegus app, System options, SMS Acknowledgements: Greeting SMS group with Enable on and Greeting text You have been added to gate controller; SMS Acknowledgments group with the texts Command done, Wrong password, Wrong data and Wrong command.](./protegus-app/gator-system-smsacks-phone.webp){ .trik-mob-img }

    **System name** takes up to 19 characters. For **Modem reboot**, choose **Daily** or **Periodically**, then set **Modem reboot time** and, for **Periodically**, also **Modem reboot period**. The app shows **Modem reboot** from firmware 2.11, and **Use automatic APN** and **Preferred carrier** from firmware 2.15.

=== "TrikdisConfig"

    **“System Options” window**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator System Options window. General settings show Object ID 0000, Object name GV17, Time set to GSM modem, Administrator Code 123456, Text language Baltic, and Modem reboot disabled. SIM settings show APN internet with Auto checked. Time zone is +2 hours with daylight saving time checked; Periodical Test is disabled." src="./image49.webp" style="width:7.086614173228346in;height:4.188976377952756in" />

**Settings group “General”**

- <span class="trik-term"><span class="trik-term-app"><strong>Account No.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Object ID</strong><span class="trik-term-note">)</span></span></span> – enter account number (4 symbol hexadecimal number, 0-9, A-F), provided by the central monitoring station (**do not use FFFE or FFFF**).

- <span class="trik-term"><span class="trik-term-app"><strong>System name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Object name</strong><span class="trik-term-note">)</span></span></span> – every event will be sent with this name.

- <span class="trik-term"><span class="trik-term-app"><strong>Time synchronization</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Time set</strong><span class="trik-term-note">)</span></span></span> – choose a source for setting the time.

- <span class="trik-term"><span class="trik-term-app"><strong>Enable SMS time synchronization</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>SMS time synchronization</strong><span class="trik-term-note">)</span></span></span> – turn it on and enter the phone number of the controller’s SIM card (in the app, **Own SIM number**). The phone number must be with an international code.

- **Administrator code** – with this code it is possible to change all of the parameters of the controller.

- **Text language** – SMS messages are sent with the symbols of the chosen language.

- **Hang-up after** – the controller declines the call after the specified time.

- **Modem reboot** – you can set the modem to restart at a specified time.

**Settings group “Periodical test”**

- <span class="trik-term"><span class="trik-term-app"><strong>Enable Test</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Test Enable</strong><span class="trik-term-note">)</span></span></span> – turn it on to send periodic test messages.

- **Test period** – setting of test sending time period.

- **Start test at** – setting of test start time. In the app, turn on **Enable Start test at** to use it.

- **Test SMS text** – enter the test SMS message text.

- **To mobile application** – if it is on, the test message will be sent to Protegus2 apps.

**Settings group “SIM”**

- **SIM card PIN** – enter the PIN code of the SIM card.

- **APN** – enter APN name. <span class="trik-term"><span class="trik-term-app"><strong>Use automatic APN</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Auto</strong><span class="trik-term-note">)</span></span></span> – if it is on, the SIM card will automatically search for an APN based on the internal list. The internal list contains APNs of several global mobile operators and APNs of several countries for domestic mobile operators. If the mobile network operator is not found, the APN value entered in the box will be used.

- **Login** – if required, enter user name.

- **Password** – if required, enter password.

- <span class="trik-term"><span class="trik-term-app"><strong>Preferred carrier</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Preferred operator</strong><span class="trik-term-note">)</span></span></span> – if a code is entered in the field, the controller will connect only to the selected mobile network operator. The mobile network operator code consists of MCC + MNC codes. This setting is relevant for global SIM cards.

**Settings group “Time zone”**

In the GATOR, you can set the current time of your country. To do this, you must specify the **Time zone** of your country and indicate if your country has a **Daylight saving time** conversion.

- <span class="trik-term"><span class="trik-term-app"><strong>Time zone</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Time zone (hours)</strong><span class="trik-term-note">)</span></span></span> – turn it on (in the app, **Enable time zone**) and enter the time zone of your country.

- **Daylight saving time** – turn it on if your country uses daylight saving time.

**Settings group** <span class="trik-term"><span class="trik-term-app"><strong>“SMS Acknowledgements”</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>“SMS ack texts”</strong><span class="trik-term-note">)</span></span></span>

- **Command done**, **Wrong password**, **Wrong data**, **Wrong command** – the text of SMS messages that the user will receive after sending SMS commands.

- **Greeting text** – the text of the greeting SMS message.

- <span class="trik-term"><span class="trik-term-app"><strong>Greeting SMS → Enable</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Force greeting message</strong><span class="trik-term-note">)</span></span></span> – turn it on to send an SMS message to a new user who was added to the gate controller by SMS or in the Protegus2 app. (This function can be turned off by SMS: HELLO 123456 OFF).

### IN/OUT <span id="53-inout-window"></span>

**Input/Output settings**

=== "Protegus app"

    Open **Advanced settings → IN/OUT → IN/OUT → Input/Output settings**. The list shows the controller’s terminals and those of the configured expanders. Tap a terminal to open its settings.

    ![Protegus app, IN/OUT, Input/Output settings: 1 Input1_1 Input, NO; 2 Input2 Disabled; 3 Output3 Disabled; 4 Output4 Disabled; 5 PGM5_5 Output, Pulse.](./protegus-app/gator-inout-terminals-phone.webp){ .trik-mob-img }

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, settings of terminal 1: Function Input, Terminal name Input1_1, SMS Event text IN1 event, SMS Restore text IN1 restore, Type NO, Delay 400, Inactive for 0, Event CID code 130, CMS on, Do not send restore events off." src="./protegus-app/gator-inout-input-phone.webp" /><span class="trik-mob-pair__caption">1 IN, an input</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, settings of terminal 5: Function Output, Terminal name PGM5_5, SMS Event text Relay ON, SMS Restore text Relay OFF, Type Pulse, Pulse time 5, Assigned input, Confirm and Control by input N/A, Event CID code 780 greyed out, CMS on, Do not send restore events off." src="./protegus-app/gator-inout-output-phone.webp" /><span class="trik-mob-pair__caption">5 OUT, an output</span></span>
    </span>

    The fields depend on **Function**: an input has **Delay** and **Inactive for**; an output has **Pulse time** (it can be changed when **Type** is **Pulse**), **Assigned input**, **Confirm** and **Control by input** (from firmware 2.14). Terminals 1 and 2 can be an input or disabled, and terminal 5 an output or disabled. The **Exit button** function is offered for inputs of iO-LORA expanders. The event CID code of an output cannot be changed. **Type** has no **EOL** for the inputs of iO-LORA expanders (also when they work as an **Exit button**), and it has one more option, **Guard**, for the outputs of the AP-IO4R; with **Guard** the app hides the output’s other control fields. An input that is already assigned to an output is not offered again. To control an output by a schedule, choose it in the schedule’s **Assigned outputs** (see **Scheduler** below).

    When a reader mode is chosen in **Tag reader settings**, the terminals the readers use are not in the list: 1 and 2 in **Single mode**, 1 to 4 in **Dual mode**.

=== "TrikdisConfig"

    **“IN/OUT” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator IN/OUT window, IN/OUT tab. The Input/Output settings table shows terminal 1 IN as Input, terminal 2 IN and terminals 3 and 4 I/O as Disabled, and terminal 5 OUT as Output named PGM5_5 with Type Pulse and a 5-second pulse. Tag reader settings and Work status settings appear below." src="./image50.webp" style="width:7.086614173228346in;height:3.015748031496063in" />

- **Terminal** – controller’s input and output terminal numbers.

- **Function** – terminal type (input, output, turned off).

- <span class="trik-term"><span class="trik-term-app"><strong>Terminal name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Name</strong><span class="trik-term-note">)</span></span></span> – enter the name of the IN input or OUT output.

- **SMS event text** – enter SMS message event text.

- **SMS restore text** – enter SMS message text for when terminal is restored.

- **Type** – specify input type (NC, NO, EOL=10kΩ) or output type (**Pulse**, **Level**).

- <span class="trik-term"><span class="trik-term-app"><strong>Inactive for</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Inactive</strong><span class="trik-term-note">)</span></span></span> – input will be inactive for specified time after first activation. Enter 0 if you want to turn this function off.

- **Delay** – input (zone) reaction time, ms.

- **CMS** – if it is on, the message will be sent to CMS (Central Monitoring Station) and to Protegus2 app.

- <span class="trik-term"><span class="trik-term-app"><strong>Do not send restore events</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>No rest.</strong><span class="trik-term-note">)</span></span></span> – if it is on, the restore event is not sent.

- <span class="trik-term"><span class="trik-term-app"><strong>Pulse time</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pulse</strong><span class="trik-term-note">)</span></span></span> – time for which the output is turned on, when output is set as “**Pulse**” type.

- <span class="trik-term"><span class="trik-term-app"><strong>Assigned outputs</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sched</strong><span class="trik-term-note">)</span></span></span> – the schedule that controls the output. In TrikdisConfig, enter the schedule number in this table; in the app, choose the output on the page of each schedule that must control it.

- <span class="trik-term"><span class="trik-term-app"><strong>Assigned input</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Assign IN</strong><span class="trik-term-note">)</span></span></span> – assign input (IN) to output to see the actual state of the device depending on the input’s state.

- <span class="trik-term"><span class="trik-term-app"><strong>Event CID code</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CID</strong><span class="trik-term-note">)</span></span></span> – Contact ID code.

- **Confirm** – specify the number of the input, when the input is triggered, control of the output (OUT) will be enabled.

- <span class="trik-term"><span class="trik-term-app"><strong>Control by input</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CTRL by IN</strong><span class="trik-term-note">)</span></span></span> – the selected input activates the output.

**Tag reader settings and work status**

=== "Protegus app"

    Open **Advanced settings → IN/OUT → IN/OUT**, then **Tag reader settings** or **Work status feature**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IN/OUT, Tag reader settings: Wiegand reader mode Single mode; IO3 as exit button, Low voltage reader and Disable reader filter off." src="./protegus-app/gator-inout-tagreader-phone.webp" /><span class="trik-mob-pair__caption">Tag reader settings, Single mode</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IN/OUT, Work status feature: Enabled off, Entry/Exit event with output off, End work status automatically At specific time, End work status at/after 16:22." src="./protegus-app/gator-inout-workstatus-phone.webp" /><span class="trik-mob-pair__caption">Work status feature</span></span>
    </span>

    **Low voltage reader** and **Disable reader filter** appear when a reader mode is chosen, **IO3 as exit button** only in **Single mode**; turning it on makes terminal 3 an input. **Tag reader settings** is in the menu only on controllers with bootloader 2.00 or later (**Boot** on the card at the top). **End work status automatically** and **End work status at/after** need firmware 2.14 or later.

=== "TrikdisConfig"

    These are the settings groups “**Tag reader settings**” and “**Work status**” at the bottom of the “**IN/OUT**” tab, shown above.

**Settings group “Tag reader settings”**

- **Wiegand reader mode** – specify the number of “Wiegand” RFID readers connected to the controller.

- <span class="trik-term"><span class="trik-term-app"><strong>IO3 as exit button</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>IO3 as exit button (5 OUT)</strong><span class="trik-term-note">)</span></span></span> – turn it on if the "Exit" button is connected to the IO3 input of the controller, and activation of the IO3 input will trigger the output (5OUT) for the duration of the set pulse.

- **Low voltage reader** – turn it on for the low voltage reader mode.

- **Disable reader filter** – turn it on to disable the internal device filter for the reader that sends short pulses.

**Settings group** <span class="trik-term"><span class="trik-term-app"><strong>“Work status feature”</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>“Work status”</strong><span class="trik-term-note">)</span></span></span>

- <span class="trik-term"><span class="trik-term-app"><strong>Enabled</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Enable “work status” feature</strong><span class="trik-term-note">)</span></span></span> – turn it on to enable the indication of the “**Work status**” in the Protegus2 app.

- **Entry/Exit event with output** – if it is on, Entry/Exit event messages will be sent when output is controlled remotely.

- <span class="trik-term"><span class="trik-term-app"><strong>End work status automatically</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Auto end of work</strong><span class="trik-term-note">)</span></span></span> – you can specify when the time tracking will be completed.

- <span class="trik-term"><span class="trik-term-app"><strong>End work status at/after</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>End work at/after</strong><span class="trik-term-note">)</span></span></span> – specify the end of the working time tracking. Depending on the previous setting, either a specific time of day or a time interval is entered.

**Scheduler**

Outputs can be controlled automatically according to a set schedule.

=== "Protegus app"

    Open **Advanced settings → IN/OUT → Scheduler**. Tap the pencil to rename a schedule and a time to change it. Tap the arrow to open the days of the week, **Mode**, the holiday settings and **Assigned outputs**, where you choose the outputs this schedule controls.

    ![Protegus app, IN/OUT, Scheduler with Schedule 1 open: switch off, Start time 09:25 and Stop time 09:28, each with the days of the week below it, Mode Level, Holiday mode Only holidays, When holidays arrives, Lock and Manual start Disabled, Assigned outputs None. Schedule 2 below it is closed, 00:00 to 00:00.](./protegus-app/gator-inout-scheduler-phone.webp){ .trik-mob-img }

    The app shows **Lock** from firmware 2.13 and **Manual start** from firmware 2.14.

=== "TrikdisConfig"

    **“Scheduler” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator IN/OUT window, Scheduler tab. The schedule table has columns for enabling, locking, output mode, holidays, and start and end times by weekday. The first row shows Output Level, Start time 09:25, and End time 09:28." src="./image51.webp" style="width:7.086614173228346in;height:2.1811023622047245in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Schedule name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Name</strong><span class="trik-term-note">)</span></span></span> – enter the name of the schedule.

- <span class="trik-term"><span class="trik-term-app"><strong>The switch next to the name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Enable</strong><span class="trik-term-note">)</span></span></span> – enable the time schedule for when the controller will control the output.

- **Lock** – turn it on to prevent the output from being controlled by other means when it is triggered according to the specified schedule.

- <span class="trik-term"><span class="trik-term-app"><strong>Manual start</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>MANUAL</strong><span class="trik-term-note">)</span></span></span> – turn it on to prevent the scheduler from enabling the output at startup. The schedule will only start running when the output is activated by the user.

- <span class="trik-term"><span class="trik-term-app"><strong>Mode</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Output mode</strong><span class="trik-term-note">)</span></span></span> – specify the mode of operation of the PGM output: “**Level**” – the output will be activated for the specified time period; “**Pulse**” – the output will be activated at the start and end of the schedule for the set pulse duration.

- **Holiday mode** – specify how the schedule works on the dates entered in **Holidays** (see below):

    - **Disabled** – holidays do not change this schedule.
    - **Ignore on holidays** – the schedule is not carried out during holidays.
    - **Additional when holidays** – an additional action is performed during holidays.
    - **Only holidays** – the schedule is carried out only during holidays.

- <span class="trik-term"><span class="trik-term-app"><strong>When holidays arrives</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Hol</strong><span class="trik-term-note">)</span></span></span> – turn it on to use holiday time (**Start time on holidays** and **Stop time on holidays**) when holidays occur.

- **Start time** – specify the time and days of the week from when the output will be turned on.

- <span class="trik-term"><span class="trik-term-app"><strong>Stop time</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>End time</strong><span class="trik-term-note">)</span></span></span> – specify the time and days of the week until when the output will be turned on.

If the PGM output mode is set to “**Level**” and only <span class="trik-term"><span class="trik-term-app"><strong>Stop time</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>End time</strong><span class="trik-term-note">)</span></span></span> is specified in the schedule, then the PGM output will be disabled at the specified time, if it was enabled. The app always shows both times: for such a schedule, choose days of the week only under **Stop time**. An output control schedule must be assigned to a PGM output.

**Holidays**

Enter the calendar holidays during which it will be possible to set the additional activation of the PGM output provided in the Scheduler table. The dates alone change nothing: what happens on a holiday is set in each schedule.

=== "Protegus app"

    Open **Advanced settings → IN/OUT → Holidays**. The two times at the top are the same for all holidays, and every schedule with **When holidays arrives** turned on uses them. Below them, each row is one holiday, with its start and stop date as year-month-day: tap a date to change it, and turn on the switch next to it.

    ![Protegus app, IN/OUT, Holidays: Start time on holidays 09:30, Stop time on holidays 09:33; first holiday 25-06-12 to 25-06-13 switched on, Annual off; second holiday 23-04-01 to 23-04-01 off, Annual off. The list goes on.](./protegus-app/gator-inout-holidays-phone.webp){ .trik-mob-img }

    The app shows **Annual** from firmware 2.16.

=== "TrikdisConfig"

    **“Holidays” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator IN/OUT window, Holidays tab. The first holiday interval is enabled, with Start date 12.06.2025 and Stop date 13.06.2025. Start time on holidays is 09:30 and Stop time on holidays is 09:33." src="./image52.webp" style="width:7.086614173228346in;height:2.0984251968503935in" />

To make a schedule follow the holidays:

1. In **Holidays**, enter the start and stop dates and turn the holiday on.
2. In **Scheduler**, open the schedule that controls the output, check that the schedule is turned on and assigned to the output, and choose its **Holiday mode**: for example, **Ignore on holidays** if it must not run on holidays, or **Only holidays** if it must run only then.
3. If the schedule must work at other times on holidays, turn on <span class="trik-term"><span class="trik-term-app"><strong>When holidays arrives</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Hol</strong><span class="trik-term-note">)</span></span></span> in the schedule and set **Start time on holidays** and **Stop time on holidays** in **Holidays**.
4. Save the settings to the controller: <span class="trik-term"><span class="trik-term-app"><strong>Write</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Write [F5]</strong><span class="trik-term-note">)</span></span></span>. In the app, the button is on the **Advanced settings** page.

- <span class="trik-term"><span class="trik-term-app"><strong>The switch next to the dates</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>En.</strong><span class="trik-term-note">)</span></span></span> – turn it on to use this holiday interval.

- **Start date** – specify the start date of the holidays.

- **Stop date** – specify the end date of the holidays.

- **Annual** – turn it on for holiday dates that repeat every year. The controller will only check holiday dates (month and day).

- **Start time on holidays** – specify the start time of the holidays.

- **Stop time on holidays** – specify the end time of the holidays.

### Modules <span id="54-modules-window"></span>

The following modules can be connected to the GATOR controller: iO-LORA, W485, E485, iO8, iO8-LORA.

By connecting the RF-LORA transceiver, you can connect the iO8-LORA wireless expander (1 pc.) and iO-LORA wireless expanders (up to 8 pcs.) to the GATOR controller. RFID readers connected to the iO-LORA wireless expansion modules can control up to 8 more PGM outputs (GATOR controller firmware version from 2.13). One iO-LORA expander with an RFID reader controls only one PGM output.

Only one iO8 or iO8-LORA expander can be connected to the GATOR controller.

If there is wireless internet (WiFi) or wired internet at the controller installation site, the W485 WiFi module or the E485 “Ethernet” module can be connected to the controller. The module will be able to transfer data to Protegus2 cloud and CMS (central monitoring station) via the Internet. Using a module (W485 or E485) with controller: 1) does not use mobile internet, it is also possible to disable controller GPRS data transmission; 2) You can use the controller without a SIM card (controlled by the Protegus2 apps).

=== "Protegus app"

    Open **Advanced settings → Modules** and tap a row. Choose the type in **Module**, then enter **Serial number** and, if you want, **Name**.

    ![Protegus app, Modules: row 1 Expander ID1, serial number 000123; rows 2 to 8 Disabled.](./protegus-app/gator-modules-phone.webp){ .trik-mob-img }

    **iO-Lora** is offered from firmware 2.13; **iO-8 expander**, **iO-8 Lora** and **AP-IO4R** from firmware 2.16. The list can hold one W485 or E485, and one iO-8, iO-8 Lora or AP-IO4R.

=== "TrikdisConfig"

    **“Modules” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator Modules window. The Module dropdown is open with options including W485 (W17u) module, E485 communicator, iO-LORA controller, IO-8, IO8-Lora, and AP-IO4R. The table also has Serial No., Name, and Firmware version columns." src="./image53.webp" style="width:7.086614173228346in;height:2.2755905511811023in" />

    After selecting the connected module and entering its serial number, go to **Modules** → **Parameters.**

- **Module** – select the module that is connected to the gate controller via RS485 from the list.

- <span class="trik-term"><span class="trik-term-app"><strong>Serial number</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Serial No.</strong><span class="trik-term-note">)</span></span></span> – enter the module serial number (6 digits), which is indicated on stickers on the module’s case and packaging.

**Network and SIM settings of the W485 and E485**

=== "Protegus app"

    The app has these settings on the module’s own page: open **Advanced settings → Modules** and tap the W485 or E485. An E485 has the same settings under **Ethernet parameters**, without **Wifi SSID** and **Wifi password**.

    ![Protegus app, page of a W485 module: Module W485 (W17u) module, Firmware version 1.00, Serial number 000123, Name Expander ID1; WiFi network parameters with Wifi SSID TRIKDIS, Wifi password, DHCP mode on, Static IP, Subnet mask and Default gateway 0.0.0.0 greyed out; SIM parameters with Disable indication of the absence of a SIM card off, Use dial and SMS when working over internet module on, Disable mobile data off.](./protegus-app/gator-module-w485-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **“Parameters” tab, WiFi module W485**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator Modules window, Parameters tab. Communicator network settings show DHCP mode checked, Static IP, Subnet mask, and Default gateway all 0.0.0.0, and WiFi SSID name TRIKDIS. In SIM parameters, Use dial and SMS when working over internet module is checked; the other two options are unchecked." src="./image54.webp" style="width:7.086614173228346in;height:2.7007874015748032in" />

    “Ethernet” module E485:

    <img alt="TrikdisConfig Gator Modules window, Parameters tab. Communicator network settings show DHCP mode checked and Static IP, Subnet mask, and Default gateway all 0.0.0.0. In SIM parameters, Use dial and SMS when working over internet module is checked; the other two options are unchecked." src="./image55.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

**Settings group** <span class="trik-term"><span class="trik-term-app"><strong>“WiFi network parameters” or “Ethernet parameters”</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>“Communicator network settings”</strong><span class="trik-term-note">)</span></span></span>

- **DHCP mode** – the module’s mode for registering to network (manual or automatic). Turn it on (automatic registration mode) and the module will automatically scan the network settings (subnet mask, gateway) and will be assigned an IP address.

    - **Static IP** – static IP address for when manual registering mode is set.
    - **Subnet mask** – subnet mask for when manual registering mode is set.
    - **Default gateway** – gateway address for when manual registering mode is set.

- <span class="trik-term"><span class="trik-term-app"><strong>Wifi SSID</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Wifi SSID name</strong><span class="trik-term-note">)</span></span></span> – name of the WiFi network that the W485 will connect to.

- <span class="trik-term"><span class="trik-term-app"><strong>Wifi password</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Wifi SSID password</strong><span class="trik-term-note">)</span></span></span> – WiFi network password.

**Settings group “SIM parameters”**

- **Disable indication of the absence of a SIM card** – turn it on to disable the indication of the absence of the SIM card in the controller.

- **Use dial and SMS when working over internet module** – turn it on to control the gate controller via call and SMS. If it is off and the module has an internet connection (WiFi or Ethernet), then calls and SMS messages are not used. If it is off and there is no internet connection, then controller can manage call and SMS messages. Controller will send SMS messages to the user.

- <span class="trik-term"><span class="trik-term-app"><strong>Disable mobile data</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Disable the use of SIM card mobile data</strong><span class="trik-term-note">)</span></span></span> – turn it on to disable the use of mobile data from the SIM card. Data will only be sent via module W485 or E485. If the module loses its internet connection, controller will store data in memory. After the connection is restored, the controller will send the saved data via the module.

### IP Reporting <span id="55-ip-reporting-window"></span>

The controller can send messages to the security company’s CMS receiver.

=== "Protegus app"

    Open **Advanced settings → IP Reporting**. The settings are on four pages: **Primary channel**, **Backup channel**, **Settings** and **Cloud**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IP Reporting, Primary channel: Enabled on, Communication type TCP/IP, Domain or IP receiver.example.com, Port 55555, Phone number empty, Encryption key masked." src="./protegus-app/gator-reporting-primary-phone.webp" /><span class="trik-mob-pair__caption">Primary channel</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IP Reporting, Backup channel: Backup channel 1 with Enabled on, Communication type TCP/IP, Domain or IP backup.example.com, Port 55555, Phone number empty, Encryption key masked; Backup channel 2 with a phone number." src="./protegus-app/gator-reporting-backup-phone.webp" /><span class="trik-mob-pair__caption">Backup channel</span></span>
    </span>

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IP Reporting, Settings: Return to Primary after 5 min, Enable IP ping on, IP ping period 60 s, Enable SMS ping on, SMS ping period 10 min, Backup reporting after 3 attempt(s), DNS 1 8.8.8.8, DNS 2 1.1.1.1." src="./protegus-app/gator-reporting-settings-phone.webp" /><span class="trik-mob-pair__caption">Settings</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, IP Reporting, Cloud: Enabled on, Parallel reporting off, Cloud access code masked." src="./protegus-app/gator-reporting-cloud-phone.webp" /><span class="trik-mob-pair__caption">Cloud</span></span>
    </span>

    Turn on **Enabled** to see a channel’s settings, then choose **Communication type**: **TCP/IP**, **UDP/IP** or **SMS**. **Backup channel** can be turned on only when the primary channel is on, and the phone number of the second backup channel appears only when the first is on. Leave **Enabled** on the **Cloud** page turned on: the app reaches the controller through the cloud service.

=== "TrikdisConfig"

    **“IP Reporting” window**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator IP Reporting window. Primary channel and Backup channel Communication type are Disabled. Settings show Return to Primary after 5 min, IP Ping period 60 s, SMS Ping period 10 min, Backup reporting after 3 attempts, DNS1 8.8.8.8, and DNS2 1.1.1.1. Enable cloud service is unchecked; Cloud Access Code is 123456." src="./image56.webp" style="width:7.086614173228346in;height:3.4960629921259843in" />

**Settings group “Primary channel”**

- **Communication type** – choose the type of communication (IP, SMS) with the CMS (Central Monitoring Station) receiver.

- **Domain or IP** – enter the receiver’s domain or IP address.

- **Port** – enter the receiver’s network port number.

- **Phone number** – phone number of CMS receiver capable of receiving SMS messages (e.g.: 370xxxxxxxx), when selected **Communication type** is SMS.

- **Encryption key** – 6-digit message encryption key that must match the encryption key of the CMS receiver.

**Settings group** <span class="trik-term"><span class="trik-term-app"><strong>“Backup channel 1”</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>“Backup channel”</strong><span class="trik-term-note">)</span></span></span>

The settings are identical to those of the main communication channel.

**Settings group “Settings”**

- **Return to primary after** – time period after which the controller will attempt to regain connection with the primary channel.

- **IP ping period** – enable sending of PING signal (in the app, **Enable IP ping**) and set the length of its period.

- **SMS ping period** – enable sending of PING signal (in the app, **Enable SMS ping**) and set the length of its period.

- **Backup reporting after** – specify amount of attempts to connect with the main channel, after which the controller will automatically connect to the backup connection channel.

- **DNS 1** and **DNS 2** – IP addresses of DNS servers.

**Settings group “Backup channel 2”**

- **Phone number** – phone number of CMS receiver capable of receiving SMS messages (e.g.: 370xxxxxxxx). The backup SMS channel is used when messages fail to send with both primary and backup channels. It is extremely useful because it functions even when IP connectivity is disrupted in the mobile operator’s network. This channel works only when GPRS mode is set both for the main channel and backup channel. SMS messages will be sent to the response center’s SMS receiver: 1) as soon as the controller is enabled for the first time; 2) after loss of TCP/IP or UDP/IP connection in the main and backup channels.

**Settings group** <span class="trik-term"><span class="trik-term-app"><strong>“Cloud”</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>“Cloud application”</strong><span class="trik-term-note">)</span></span></span>

- <span class="trik-term"><span class="trik-term-app"><strong>Enabled</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Enable cloud service</strong><span class="trik-term-note">)</span></span></span> – turn it on to enable the cloud service. The controller will be able to communicate with the Protegus2 app and it will be possible to remotely configure the controller with the TrikdisConfig program.

- **Parallel reporting** – the messages are sent simultaneously to the CMS, Protegus2 app and to users. When not enabled, messages to Protegus2 app and users will be sent only after being sent to CMS.

- **Cloud access code** – 6-digit code for connecting with Protegus2 (default code - 123456).

### Users <span id="56-user-list-window"></span>

**Users**

=== "Protegus app"

    Open **Advanced settings → Users → Users**. The app reads the user list from the controller the first time you open it. Tap a user or an empty row to open its settings. If you have searched the list, clear the search first. **Delete** clears the user’s details and turns the user off. Before you give that row to someone else, check its **Assigned to schedules** and **Automatic call control** too.

    ![Protegus app, Users list: Unauthorised access, Import users, sort and search buttons; administrator 1A John Smith and empty rows 2A to 7A on a grey background; users 11 Emma Brown and 12 Peter Green, then empty rows from 13.](./protegus-app/gator-users-phone.webp){ .trik-mob-img }

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, administrator John Smith: Delete button, Name, Email, Phone/RFID, Code, Send greeting SMS off; Controlled outputs PGM5_5 off; ACK for SMS message, Receive Test SMS and Forward unknown SMS off; SMS notification for Input1_1 and PGM5_5 on; Automatic call control PGM5_5 off." src="./protegus-app/gator-user-admin-phone.webp" /><span class="trik-mob-pair__caption">Administrator (1A to 7A)</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, user Emma Brown: Delete button, Enabled on, Name, Email, Phone/RFID, Code, Send greeting SMS off, Assigned to schedules None; Controlled outputs PGM5_5 on; Valid from 2025-10-13 00:00 and Valid until 2025-10-14 00:00, both off; Enable counter off, Set counter 0, Current counter 0; Automatic call control PGM5_5 off." src="./protegus-app/gator-user-phone.webp" /><span class="trik-mob-pair__caption">User (11 to 1010)</span></span>
    </span>

    **Unauthorised access** at the top of the list holds the settings for people who are not in the user list. **Import users** adds several users at once: paste a list with one user per row (name, phone number, email; at least a phone number or an email), choose the settings they all get, tap **Import users**, then go back to **Advanced settings** and tap **Write**. The users go into the empty rows. **Valid from** and **Valid until** apply only when the switch next to the date is on. The app shows **Automatic call control** from firmware 2.10, for the controller’s own outputs only, and **Assigned to schedules** from firmware 2.14, when a user can have several schedules; with older firmware, choose the users on the schedule’s own page (see **Scheduler of users** below). **Code** is shown only on controllers with bootloader 2.00 or later (**Boot** on the card at the top).

=== "TrikdisConfig"

    **“Users” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Gator User list window, Users tab. Above the user table are Register RFID and Clear users buttons. The table includes ID, E-mail address, Phone/RFID, Name, En, GRE, Schedule, Dial, and More Settings columns; one row is marked Not authorized." src="./image57.webp" style="width:7.086614173228346in;height:1.9015748031496063in" />

    Click “**More settings**” in the user’s row to open the additional user settings window. For an administrator (1A to 7A):

    <img alt="TrikdisConfig User settings window. Enabled is checked. SMS notification for IN1 and OUT5 is checked; ACK for SMS message, Receive test SMS, Forward unknown SMS, and Can control outputs OUT5 are unchecked." src="./image58.webp" style="width:4.330708661417323in;height:3.4803149606299213in" />

    For a user (11 to 1010):

    <img alt="TrikdisConfig User settings window. Assign schedule is blank. Valid from shows 13.10.2025 00:00 and Valid until shows 14.10.2025 00:00, with both date checkboxes unchecked. Enable counter is unchecked; Set counter and Current counter both show 0." src="./image59.webp" style="width:4.330708661417323in;height:3.9763779527559056in" />

- **ID** – user serial number. Numbers with the letter "A" (1A to 7A) are administrator numbers that can make settings on the controller, control outputs, and receive messages from the gate controller. Other user numbers (11 to 1010) can control outputs.

- <span class="trik-term"><span class="trik-term-app"><strong>Enabled</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>En, Enabled</strong><span class="trik-term-note">)</span></span></span> – if it is on, the user is allowed to control outputs OUT. In the app, administrators have no such switch.

- **Name** – specify user’s name.

- <span class="trik-term"><span class="trik-term-app"><strong>Email</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>E-mail address</strong><span class="trik-term-note">)</span></span></span> – specify user’s e-mail address.

- <span class="trik-term"><span class="trik-term-app"><strong>Phone/RFID</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Phone/RFID, Phone or RFID code</strong><span class="trik-term-note">)</span></span></span> – enter the user’s phone number (e.g.: +370xxxxxxxx) or the ID number of the RFID pendant (card).

- <span class="trik-term"><span class="trik-term-app"><strong>Code</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Code, Keypad code</strong><span class="trik-term-note">)</span></span></span> – if an RFID reader with keypad (Wiegand 26/34) is connected to the controller, then the user can enter the control code.

- <span class="trik-term"><span class="trik-term-app"><strong>Send greeting SMS</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>GRE, Greetings</strong><span class="trik-term-note">)</span></span></span> – turn it on to send a welcome SMS message to the user by the GATOR controller.

- <span class="trik-term"><span class="trik-term-app"><strong>Controlled outputs</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Output, Can control outputs</strong><span class="trik-term-note">)</span></span></span> – mark the outputs that will be controlled by the user.

- <span class="trik-term"><span class="trik-term-app"><strong>Automatic call control</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Dial, Automatic call control</strong><span class="trik-term-note">)</span></span></span> – mark the outputs that will be automatically activated when making a call (if the user has several OUT outputs assigned), after which the call will be rejected.

!!! note
    If <span class="trik-term"><span class="trik-term-app"><strong>Unauthorised access → Enabled</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>En. of user No. 10, “Not authorized”</strong><span class="trik-term-note">)</span></span></span> is off, users not on the users list will be banned from controlling the controller with phone call.

**Administrator settings (numbers from 1A to 7A)**

- **ACK for SMS message** – administrator will get answer SMS messages when they control and configure the controller with SMS messages.

- **Receive test SMS** – turn it on and administrator will receive test messages.

- **Forward unknown SMS** – SMS message forwarding from unknown numbers.

- **SMS notification for** – specify the inputs and outputs (IN1, IN2, OUT3, OUT4, OUT5) that the administrator will receive SMS notifications about. The app lists every terminal that is not disabled, by its name.

**User settings (numbers from 11 to 1010)**

- <span class="trik-term"><span class="trik-term-app"><strong>Assigned to schedules</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Schedule, Assign schedule</strong><span class="trik-term-note">)</span></span></span> – assign a schedule (in TrikdisConfig, the numbers of the required schedules) for when the user can control outputs OUT.

- **Valid from** – specify date and time from when the user can control the controller.

- **Valid until** – specify date and time until when the user can control the controller.

- **Enable counter** – turn it on to enable the counter.

- **Set counter** – specify number of times that user can control the controller during the chosen time.

- **Current counter** – current number of control times.

#### RFID pendant (card) registration 

Connect the RFID reader to the controller (see p.2.6 " Schematic for connecting for RFID reader (Wiegand 26/34)"). Turn on the power to the controller. Specify how many RFID readers are connected: **Wiegand reader mode** in **IN/OUT**.

=== "Protegus app"

    You can add an RFID pendant (card) as a new user of the system, or in **Advanced settings**. The app does not read the card with the reader: enter its ID number.

    **As a new user.** In the *Protegus2* application, select “Add New User”. Enter e-mail address, user name, RFID pendant (card) ID number, user 4-character code (when using an RFID keypad reader). Mark the controlled “Output”. Press “NEXT”. New user with RFID pendant (card) added to user list.

    <img alt="Protegus2 Edit user screen. Email, Name, Phone number or RFID code, and Code fields are highlighted. The Output5 control switch is on, and Save is highlighted." src="./image66.webp" style="width:2.7559055118110236in;height:5.6141732283464565in" />

    **In Advanced settings.** Open **Advanced settings → Users → Users** and tap an empty row. Enter **Name** and the card’s ID number in **Phone/RFID** (and **Code**, when using an RFID keypad reader), turn on **Enabled** and the output under **Controlled outputs**. Go back to **Advanced settings** and tap **Write**.

=== "TrikdisConfig"

    Connect the USB Mini-B cable to the controller. Specify how many RFID readers are connected in the TrikdisConfig window "IN / OUT".

    <img alt="TrikdisConfig IN/OUT window. The Wiegand reader mode menu is open with Dual Reader selected and Single Reader available." src="./image60.webp" style="width:7.086614173228346in;height:2.97244094488189in" />

    Click “**Register RFID**” in the “User list” window.

    <img alt="TrikdisConfig User list window with the Register RFID button highlighted above the Users table." src="./image61.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    The RFID pendants (cards) registration window will open.

    <img alt="TrikdisConfig RFID registration mode window prompts Add RFID tag/card to reader and shows a STOP registration button." src="./image62.webp" style="width:2.854330708661417in;height:2.3070866141732282in" />

    Attach the RFID pendant (card) to the RFID reader. A new window will open when the reader scans the pendant (card). In it, “**Enter user name**” and select the “**User can control PGM Output 5**”. Press the “**ADD**” button. / Repeat the steps above to add more RFID pendant (cards). When the registration of all RFID pendant (cards) is completed, press the “**STOP registration**” button. / Press the button **Write [F5]** to save the RFID pendant list to the controller.

    <img alt="TrikdisConfig RFID registration mode window after a card is found. Enter user name is filled in, User can control PGM Output 5 and Device administrator are checked, and the ADD button is highlighted." src="./image63.webp" style="width:2.858267716535433in;height:2.6653543307086616in" />

    RFID pendants (cards) can be registered in *TrikdisConfig* by entering their ID numbers in the “Phone/RFID” field. Give the user a Name, check field the “En.” and a managed “Outputs” field. Press the Write [F5] button to save the list of RFID pendants (cards) to the controller.

    <img alt="TrikdisConfig User list window. A newly added user row is highlighted, with Phone/RFID and Name filled in, En checked, and output 5 checked." src="./image65.webp" style="width:7.086614173228346in;height:1.9133858267716535in" />

The ID number is printed on the RFID pendant (card):

<img alt="RFID card with its printed ID number highlighted along the lower edge." src="./image64.webp" style="width:2.3818897637795278in;height:1.515748031496063in" />

**Scheduler of users**

The user can control the outputs according to the set schedule. The schedule must be assigned to the user. These schedules have no holiday settings.

=== "Protegus app"

    Open **Advanced settings → Users → Scheduler**. Tap the pencil to rename a schedule and a time to change it. Tap the arrow to open the days of the week and **Assigned users**, where you choose the users of this schedule. Only users with **Enabled** on are listed there; **Unauthorised access** has its own switch at the top.

    ![Protegus app, Users, Scheduler: note Settings have been changed press Write to save them; Schedule 1 open, switch off, Start time and Stop time 00:00, each with the days of the week below it, Assigned users None; Schedules 2 and 3 closed, 00:00 to 00:00, off. The list goes on.](./protegus-app/gator-users-scheduler-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **“Scheduler” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig User list Scheduler tab. Schedule 1 through Schedule 5 each have an Enable checkbox, Start time and weekdays, and Stop time and weekdays; the visible times are 00:00 and the checkboxes are unchecked." src="./image67.webp" style="width:7.086614173228346in;height:2.2125984251968505in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Schedule name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Name</strong><span class="trik-term-note">)</span></span></span> – enter a name for the schedule.

- <span class="trik-term"><span class="trik-term-app"><strong>The switch next to the name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Enable</strong><span class="trik-term-note">)</span></span></span> – enable time schedule when the user will be able to control the controller’s outputs.

- **Start time** – specify time and days of the week from when the user can control controller’s outputs.

- **Stop time** – specify time and days of the week until when the user can control controller’s outputs.

**Black list**

The “**Black list**” contains e-mail addresses, phone numbers, RFID pendant (card) ID numbers of users who are banned from controlling the controller.

=== "Protegus app"

    Open **Advanced settings → Users → Black list**, tap an empty row and enter the phone number or email.

    ![Protegus app, Users, Black list: row 1 with a phone number, rows 2 to 7 empty. The list goes on.](./protegus-app/gator-users-blacklist-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **“Black list” tab**
    {: .trik-tab-title }

    <img alt="TrikdisConfig User list Black list tab showing an empty Email/Phone no table." src="./image68.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    There is an easy way to add new items to the black list straight from the events log. Right-click on a telephone number, e-mail address, RFID pendant (card) ID number and choose “**Add to black list**”.

### System events <span id="57-system-events-window"></span>

Setting up sending controller events to the CMS (central monitoring station) and to the Protegus2 application.

=== "Protegus app"

    Open **Advanced settings → System events** (shown from firmware 2.16). The switch in the row turns the event on or off; tap the arrow for the rest of its settings, which can be changed only while the event is on. The **CID code** of some events may be fixed.

    ![Protegus app, System events: IPcom registration open, switched on, Report to CMS on, Report to cloud on, CID code 700; below it Test 602, Output ON/OFF 780, Configuration changed 306, RS485 bus fault 333 and Exit button 779, all on. The list goes on.](./protegus-app/gator-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **“System events” window**
    {: .trik-tab-title }

    <img alt="TrikdisConfig System events window. The table lists event names and CID codes, including IPcom registration 700, Test 602, Output ON/OFF 780, Configuration changed 306, RS485 bus fault 333, Exit button 779, Access denied 421, Working start/end 786, Automatic work end 787, and Test when work status 601. Enabled, CMS, and Cloud are checked for each visible event." src="./image69.webp" style="width:7.086614173228346in;height:2.295275590551181in" />

- **ID** – event’s number on the list. *Only in TrikdisConfig.*

- **Event name** – event name.

- <span class="trik-term"><span class="trik-term-app"><strong>The switch next to the name</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Enabled</strong><span class="trik-term-note">)</span></span></span> – enable event recognition.

- <span class="trik-term"><span class="trik-term-app"><strong>Report to CMS</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CMS</strong><span class="trik-term-note">)</span></span></span> – messages about chosen events will be sent to CMS.

- <span class="trik-term"><span class="trik-term-app"><strong>Report to cloud</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Cloud</strong><span class="trik-term-note">)</span></span></span> – notifications about chosen events will be sent to Protegus2 app.

- **CID code** – event’s Contact ID code.

### Event log <span id="58-events-log-window"></span>

=== "Protegus app"

    Open **Advanced settings → Event log** and tap **Read log**. **Clear log** erases the log; it is shown only to users who may change advanced settings. If the app asks for the **Configuration access code**, enter it.

    ![Protegus app, Event log: Read log and Clear log buttons; seven events, newest first, each with its number, event, user or source and time, for example Output ON. OUT 5, Emma Brown, 2025-10-07 17:14:05.](./protegus-app/gator-eventlog-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **“Events Log” window**
    {: .trik-tab-title }

    <img alt="TrikdisConfig Events Log window with Read Log and Clear Log buttons. The table has Event No., Name / E-mail, Tel number, Time, and Event definition columns; visible entries include System start, Low Power, and Output OFF, OUT 5." src="./image70.webp" style="width:7.086614173228346in;height:2.1141732283464565in" />

    Click the button “**Read Log**”.

The events log will be read from the controller’s memory. It provides information about the controller’s actions and its internal events.

### Restore default settings 

*Only in TrikdisConfig.* To restore the default settings of the controller you need to click the “**Restore**” button in the TrikdisConfig program window.

<img alt="TrikdisConfig Default settings section with the Restore button highlighted above the IMEI/Unique ID field." src="./image71.webp" style="width:7.086614173228346in;height:1.0118110236220472in" />

### Settings for gate state indication 

Protegus2 app and Widget can show the current state of the gates (closed or open). For this to work, the controller‘s input IN1 must be connected to the automatic gate‘s state output as shown in chapter 2.5 “Schematic for connecting an automatic gate opener to the controller”.

=== "Protegus app"

    1. Open **Advanced settings → IN/OUT → IN/OUT → Input/Output settings** and tap terminal 1 (it is not in the list when a reader mode is chosen in **Tag reader settings**). Check that **Function** is **Input**. If you want to receive SMS messages about the gates opening/closing, enter **SMS Event text** and **SMS Restore text**.
    2. Go back, tap the output that controls the gates and choose the input in **Assigned input**. An input that is already in use for an output (under **Assigned input**, **Confirm** or **Control by input**) is not in the list. If the right input is already shown, leave it.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, settings of terminal 1 for the gate state: Function Input, Terminal name Input1_1, SMS Event text Open, SMS Restore text Close, Type NO, Delay 400, Inactive for 0, Event CID code 130, CMS on, Do not send restore events off." src="./protegus-app/gator-gate-input-phone.webp" /><span class="trik-mob-pair__caption">1 IN: SMS texts</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Protegus app, settings of terminal 5 for the gate state: Function Output, Terminal name PGM5_5, Type Pulse, Pulse time 5, Assigned input Input1_1, Confirm and Control by input N/A." src="./protegus-app/gator-gate-output-phone.webp" /><span class="trik-mob-pair__caption">5 OUT: Assigned input</span></span>
    </span>

    3. To send the SMS messages to an administrator, open **Advanced settings → Users → Users**, tap the administrator and turn on the input under **SMS notification for**.
    4. Go back to **Advanced settings** and tap **Write**.

=== "TrikdisConfig"

    In the TrikdisConfig window “**IN/OUT**”, assign the connected input to the controller output that will control the gates:

    <img alt="TrikdisConfig IN/OUT window. The highlighted 1 IN row has Function Input, Name Input1_1, SMS event Open, SMS restore Close, Type NO, Inactive 0, and Delay 400. In the 5 OUT row, Assign I is set to 1 IN." src="./image72.webp" style="width:7.086614173228346in;height:2.0826771653543306in" />

    If you want to receive SMS messages about the gates opening/closing, enter SMS texts for input 1IN event/restore.

    In the "**Users**" window, click on the “**More settings**” button.

    <img alt="TrikdisConfig Gator, Users tab: the More Settings button is highlighted for a user row." src="./image73.webp" style="width:7.086614173228346in;height:1.7440944881889764in" />

    In the “User settings” window, tick the IN1 box if you want the user to receive SMS messages about the state of the gate. Click “Save”.

    <img alt="TrikdisConfig User settings window: under SMS notification for, IN1 and OUT5 are checked. The IN1 checkbox is highlighted, and Save is below." src="./image74.webp" style="width:4.330708661417323in;height:3.4606299212598426in" />

## Setting parameters remotely 

!!! warning "Important"
    Remote configuration will only work when:

    1.  Protegus service is enabed. Enabling the service is
        described in chapter 5.5 ""IP reporting" window";

    2.  Power is on (“POWER” LED is blinking green);

    3.  Connected to network (“NETWORK” LED is green solid and yellow
        blinking).
1.  Download the program TrikdisConfig from [www.trikdis.com](http://www.trikdis.com) ([direct download](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)).

2.  Make sure that the controller is connected to the internet and connection to Protegus is enabled***.***

3.  Launch the configuration program TrikdisConfig and in the field “**Unique ID**” of the “**Remote access**” section enter the “**IMEI/Unique ID**” number of your controller (the IMEI number is given on the stickers that can be found on the lower part of the device’s case and on the packaging).

<img alt="TrikdisConfig Remote access section: the Unique ID field and Configure button are highlighted, with the System Name field between them." src="./image75.webp" style="width:7.086614173228346in;height:2.043307086614173in" />

4. In the field “**System Name**” you can give any name to this controller. Click “**Configure**”.

2.  The controller configuration window will open. Click the button **Read [F4]** for the program to read the parameters currently set for the controller. If a window for entering the *Administrator code* opens, enter the six-symbol *administrator code*. To make the program remember the code, tick the box next to “**Remember password**” and click the button **Write [F5]**.

3.  Set the desired settings for the controller and afterwards click **Write [F5]**. To disconnect from the controller click “**Disconnect**” and exit the TrikdisConfig program.

## Testing of Cellular gate controller 

When configuration and installation are finished, test the system:

1.  Check if the power is on;

2.  Check network connectivity (“**NETWORK**” indicator must be green solid and blink yellow);

3.  To test the controller’s inputs, trigger them and make sure that the recipients get correct messages;

4.  To test the controller’s outputs, turn them on remotely and make sure that the recipients get correct messages and the outputs are activated correctly.

## Updating firmware manually 

!!! note
    When the controller is connected to TrikdisConfig, the program
    will offer to update the device's firmware if updates are available.
    Updates require an internet connection. / If antivirus software is
    installed in your computer, it might block the automatic firmware update
    function. In this case you will have to reconfigure your antivirus
    software.
The controller’s firmware can also be updated and changed manually. All prior controller parameters remain after update. When writing manually, the firmware can be changed to an older or a newer version. Follow these steps:

1.  Launch ***TrikdisConfig**.*

2.  Connect the controller to a computer using a USB Mini-B cable or connect to the controller remotely. If a newer version of firmware is available, the program will offer to install it.

3.  Choose the menu branch “**Firmware**”.

4.  Click the “**Open firmware**” button and choose the required firmware file.

    <img alt="TrikdisConfig Gator, Firmware window: an empty Open firmware file field, Open firmware button, Start update (F12) button and progress bar at 0%." src="./image76.webp" style="width:7.086614173228346in;height:2.47244094488189in" />

5.  Click the button **Start update [F12]**.

6.  Wait for the update to finish.

## Safety precautions 

The Cellular gate controller should only be installed and maintained by qualified personnel.

Please read this manual carefully prior to installation in order to avoid mistakes that can lead to malfunction or even damage to the equipment.

Always disconnect the power supply before making any electrical connections.

Any changes, modifications or repairs not authorized by the manufacturer shall render the warranty void.

<img alt="Crossed-out wheeled bin symbol (WEEE), indicating the device must be disposed of separately from household waste." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" />Please adhere to your local waste sorting regulations and do not dispose of this equipment or its components with other household waste.
