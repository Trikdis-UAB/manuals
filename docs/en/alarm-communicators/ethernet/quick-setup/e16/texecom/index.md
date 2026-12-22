# Texecom with E16 quick setup

Short steps to connect the E16 communicator to Texecom Premier and Premier Elite panels, configure E16 for IP reporting, and add the system to Protegus2. Use this together with the full E16 manual for all other settings.

!!! caution
    Install and service only by qualified personnel. Disconnect power before wiring. Unauthorized changes void warranty.

## Prerequisites

- E16 communicator with LAN connected and a USB Mini-B cable available for configuration.
- Texecom Premier / Premier Elite panel with installer access.
- Texecom EX-CRP4 cable for serial connection.
- CMS object ID / account number if reporting to CMS.
- Protegus2 account and communicator MAC / Unique ID.

## Quick configuration with *TrikdisConfig* software

1. Download **TrikdisConfig** from [www.trikdis.com](http://www.trikdis.com) ([direct download](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) and install it.
2. Open the E16 casing with a flat-head screwdriver.

![Open the E16 casing](../../../../e16/image6.webp)

3. Connect E16 to the computer with a USB Mini-B cable.
4. Run **TrikdisConfig**. The software will recognize the communicator and open the configuration window.
5. Click **Read [F4]** to load the current settings. If requested, enter the Administrator or Installer 6-digit code.

Complete the subsection that matches the installation:

- **Protegus2 app** if the system will be controlled remotely by users.
- **Central Monitoring Station** if the communicator will report to CMS.
- Complete both subsections if the communicator must support both CMS and Protegus2.

### Settings for connection with Protegus2 app

**In "System settings" window:**

![E16 system settings](../../../../e16/image7.webp)

1. Select the **Security panel model** that will be connected to the communicator.
2. Select **Remote Arm/Disarm** if users must control the panel in Protegus2 with their keypad code.
3. For direct control of Paradox and Texecom panels, enter the **Security panel PC download password**. It must match the password set in the control panel.

!!! note
    For direct control to work, the control panel must also be programmed as described in the panel-specific section below.

**In "User reporting" window, "PROTEGUS Cloud" tab:**

![E16 Protegus Cloud settings](../../../../e16/image8.webp)

4. Tick **Enable connection** to the Protegus Cloud.
5. Change the **Protegus Cloud access Code** if users should be asked to enter it when adding the system to Protegus2.

After finishing configuration, click **Write [F5]** and disconnect the USB cable.

### Settings for connection with Central Monitoring Station

**In "System settings" window:**

![E16 CMS system settings](../../../../e16/image9.webp)

1. Enter the **Object ID** provided by the Central Monitoring Station.
2. Select the **Security panel model** that will be connected to the communicator.

**In "CMS reporting" window settings for "Primary channel":**

![E16 CMS reporting settings](../../../../e16/image10.webp)

3. Set **Communication type** to **IP**.
4. Select the protocol required by the receiver: **TRK**, **DC-09_2007**, **DC-09_2012**, or **TL150**.
5. Enter the receiver encryption key if the selected protocol requires it.
6. Enter the receiver **Domain or IP** and **Port**.
7. Select **TCP** or **UDP**.
8. Configure backup and parallel channels if the installation requires redundancy.

!!! note
    If you select a **DC-09** protocol, also enter the object, line, and receiver numbers in the **Settings** tab of the **CMS reporting** window.

After finishing configuration, click **Write [F5]** and disconnect the USB cable.

## Wiring

Use the Texecom EX-CRP4 cable (ordered separately) and connect the panel to E16 as shown below:

| E16 terminal | Texecom EX-CRP4 wire | Notes |
| --- | --- | --- |
| `+DC` | `R` (red) | `+12V` supply |
| `-DC` | `B` (black) | Panel ground |
| `CLK` | `BL` (blue) | Serial bus |
| `DATA` | `W` (white) | Serial bus |

<img alt="E16 Texecom panel connection diagram" src="../images/texecom.webp" style="width:5.2in;max-width:100%;height:auto;" />

## Panel programming

Texecom panels must be programmed for both event reading and remote control.

1. In **Wintex**, open **Communication Options** and go to the **Options** tab.
2. Enter the 4-digit **UDL passcode**.
3. Make sure the **UDL passcode** matches the **Security panel PC download password** entered in E16 **System settings** when **Remote Arm/Disarm** is enabled.
4. If programming from a keypad, enter the 4-digit installer code and press **[Menu]** to enter programming mode.
5. Press **[9]**, then **[7][6][2]**, and enter the 4-digit **UDL passcode**.
6. Press **[Yes]** and exit programming mode by pressing **[Menu]**.

## Add system to Protegus2

1. Open [Protegus2](https://www.protegus.app) and click **Add new system**.
2. Enter the E16 **MAC / Unique ID**.
3. Enter the system name and finish the wizard.
4. If you use keyswitch control instead of direct control, connect `I/O 1` to the panel keyswitch zone and configure the area in Protegus2 with `PGM1` in **Pulse** or **Level** mode.
5. Wait until the system shows as online.

## System check

1. Arm and disarm the system from the keypad.
2. Trigger a test alarm while the system is armed.
3. Confirm that events reach the CMS and Protegus2.
