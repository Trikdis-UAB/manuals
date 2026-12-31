# Protegus App

The Protegus app (Protegus2) lets users control their security system remotely and get notifications about its events. Installers use the same app to add TRIKDIS devices to Protegus and set them up. It runs on Android and iPhone, and in a web browser at [web.protegus.app](https://web.protegus.app). This manual describes the phone layout. The desktop browser layout has the same functions, arranged differently.

Settings for a particular device (**Advanced settings**) are described in that device's own manual.

**Common questions**

??? question "Arming from the Protegus app fails with “Incorrect keypad code”. How do I fix it?"

    --8<-- "en/faq/index.md:protegus-incorrect-keypad-code-body"

??? question "I limited what the installer can change, but in the Protegus app I can still change every setting. Why?"

    --8<-- "en/faq/index.md:protegus-installer-restrictions-body"

Don't see your question? Contact [support@trikdis.lt](mailto:support@trikdis.lt).

<span id="getting-started"></span>

## Getting started

Install the Protegus app from Google Play or the App Store, or open [web.protegus.app](https://web.protegus.app) in a browser.

<span id="register"></span>

### Create an account

If the system's owner invited you, use the link in the invitation email instead; see [You were invited to a system](#invited).

1. On the log-in screen, tap **Register user**.
2. Enter your email, tick **I agree to the End User License Agreement** and tap **Next**. You can also sign up with **Sign in with Google**, or **Sign in with Apple** in the iPhone app.

    ![Protegus app 'Register user' page: 'Enter your email address', the note 'If you do not have a Protegus2 account, we will create one immediately', an empty Email field, the 'I agree to the End User License Agreement' checkbox, a 'Sign in with Google' button and a greyed-out Next button.](./protegus-app/protegus-register-phone.webp){ .trik-mob-img }

3. On **Confirm Your email address**, enter the 3-digit code from the email. If it doesn't arrive, check the spam folder. The code is valid for 24 hours.
4. **Create a password**: at least 8 characters, with a digit, an uppercase and a lowercase letter.
5. **Enter your name**. It is shown in the system's event and user lists.

<span id="older-protegus"></span>

### If you used the older Protegus app

This manual is about Protegus2. The older Protegus is a separate service with its own accounts, and Protegus2 calls it **Europe v1**. Your account and systems there don't appear in Protegus2 by themselves:

1. Create a Protegus2 account. Use the same email address as in the older app: Protegus2 checks it when you move a device.
2. Add each device again; see [The device is in Europe v1 or another region](#other-region).

<span id="log-in"></span>

### Log in

1. Under **Your region**, choose the region where your account was created. Enter your **Email** and tap **Next**.

    ![Protegus app log-in page: 'Log in', 'Enter your account email address to log in.', Your region set to Europe v2, an empty Email field, the Next button and Back; below them Sign in with Google, Forgot password, Register user, Register company account and Help.](./protegus-app/protegus-login-email-phone.webp){ .trik-mob-img }

2. Enter your **Password** and tap **Log in**. If you registered with Google or Apple, use **Sign in with Google** or **Sign in with Apple** instead.
3. If two-factor authentication is on, enter the 6-digit code from your authenticator app. Tick **Remember this device for 30 days** to skip this step on this phone.

The app then opens the system you used last.

| Message | What to do |
|---|---|
| This user does not exist. | Check the email address and the region, or tap **Register.** |
| This user is not activated. | Registration wasn't finished. Tap **Activate.** to get a new code. |
| There is no password set. | Tap **Set password**. |
| This user is registered with a Google account. | Log in with **Sign in with Google**. |
| This user is registered with a social account. Use social login buttons bellow. | Log in with **Sign in with Apple** or **Sign in with Google**. |
| Wrong password. | Try again, or reset the password (below). |
| Too many login attempts. Please try again in N minutes. | After 5 wrong passwords, logging in is blocked for 15 minutes, even with the right password. Wait, then try again. |

<span id="reset-password"></span>

### Forgot your password

1. On the log-in screen, tap **Forgot password**, enter your email and tap **Reset password**.
2. Open the link in the email within 60 minutes. Only the newest link works, and only once.
3. Create a new password and log in.

A password reset turns off Face ID or fingerprint log-in on all your devices; turn it on again afterwards.

<span id="several-accounts"></span>

### Several accounts on one phone

The phone remembers every account that has logged in on it. **Choose account** lists them: tap one to switch, **Add account** to add another, or **Forget accounts** to remove one from the list. In the app's menu, **Change account** and **Log out** do the same.

![Protegus app 'Choose account' page: one saved account, Sample Installer, installer@example.com, role Installer, region Europe, ticked; buttons Add account and Forget accounts; below them Sign in with Google, Register user, Register company account and Help.](./protegus-app/protegus-login-accounts-phone.webp){ .trik-mob-img }

<span id="biometric"></span>

### Face ID or fingerprint

After you log in with a password, the phone app offers **Log in faster next time?** You can also turn it on or off in **Profile** (**Face ID login**, or the fingerprint equivalent). **Require biometric auth. on every app activation** also asks for it each time you open the app, come back to it, or unlock the phone with the app on the screen.

Logging out, changing or resetting the password, and turning off two-factor authentication all turn biometric log-in off. If the app says "Biometric login is no longer valid. Please log in with your password.", log in with the password once and turn it on again.

<span id="two-factor"></span>

### Two-factor authentication

Two-factor authentication asks for a code from an authenticator app (such as Google Authenticator) when you log in.

1. Open **Profile → Two-factor authentication** and tap **Enable two-factor authentication**.
2. Scan the QR code with the authenticator app, and enter the 6-digit code it shows.
3. Save the **Recovery codes**. If you lose the phone with the authenticator app, enter a recovery code instead of the 6-digit code.

### Change the password or delete the account

**Profile → Change password** asks for the current and the new password, then logs you out.

**Profile → Delete profile** deletes the account for good. Systems you own are deleted too, and their other users lose access to them.

<span id="get-a-system"></span>

## Getting a system into the app

A system gets into your Protegus app in one of three ways:

- **You were invited:** the system's owner added you as a user.
- **The system was handed over to you:** your installer transferred its ownership to you.
- **You add it yourself:** you add a new device with its Unique ID.

If an installer set up your system, you don't add it again. Ask the installer to invite you or hand it over.

<span id="invited"></span>

### You were invited to a system

The system's owner, or a user allowed to edit the user list, adds you by your email address (**Settings → Users → +**). The owner also chooses what you may do: control areas and outputs, see events, bypass zones and so on.

- **You're new to Protegus:** you receive an email with a link. Open it within 7 days, choose **Create a password**, then **Enter your name**. The system is then in your app.
- **You already have an account:** log in as usual. The system is added to your account as soon as the owner saves you as a user.

If the link has expired, the app shows "Activation failed. This link or code is no longer valid, or your account has already been activated." Ask the owner to add you again.

<span id="ownership-transfer"></span>

### The system was handed over to you

An installer usually sets the system up under their own account and then transfers its ownership to you:

1. The installer opens the system's **Settings → Transfer system**.
2. They choose you with **Choose from list** or type your email, and tap **Transfer**.

    ![Protegus app 'Transfer system' page: the note that the system is transferred to another user's registered e-mail address and that the current owner loses control of it, a 'Choose from list' row, an empty Email field, and the Transfer button.](./protegus-app/protegus-system-transfer-phone.webp){ .trik-mob-img }

The transfer is immediate. You don't have to accept it, and you receive an email about it. The system appears in your app with you as its owner. The previous owner loses control of the system; other users keep their access. Afterwards the installer sees the system only in their read-only **Systems History**.

Your email should already be registered in Protegus. An installer can also transfer to an email that isn't registered yet: the app asks to confirm, and you then receive an email to activate your new account.

An installer or company administrator who added the system can tap **Finish without transferring** instead. The system then has no owner and stays with their company.

<span id="add-system"></span>

### Add a new system

Before you start, make sure the device is powered and connected to the internet, and find its **Unique ID/IMEI**. It is printed on the device and on its packaging, often as a QR code; see the device's manual. The pictures below show a GET communicator.

If the device isn't installed yet, start with its short setup guide. It covers the wiring, the first settings and adding the system to the app:

| Device | Short setup guide |
|---|---|
| GT, GT+, GET communicators | By panel: [Paradox SP/MG](../alarm-communicators/cellular/quick-setup/paradox/index.md), [DSC PowerSeries Neo](<../alarm-communicators/cellular/quick-setup/dsc neo hs/GT+ NEO HS2016 2026 01 07.md>), [DSC PowerSeries](<../alarm-communicators/cellular/quick-setup/dsc pc/GT+ DSC PC585 2026 01 06.md>), [Honeywell Vista](<../alarm-communicators/cellular/quick-setup/honeywell vista/GT+ Honeywell vista 48 ENG 2026 01 07.md>), [Interlogix NX-4v2 / NX-6v2](<../alarm-communicators/cellular/quick-setup/interlogix nx-4v2 nx-6v2/GT+ Interlogix NX-4V2 NX-6V2 ENG 2026 01 07.md>), [Interlogix NX-8v2](<../alarm-communicators/cellular/quick-setup/interlogix nx-8v2/GT+ Interlogix NX-8V2 2026 01 07.md>), [Texecom](<../alarm-communicators/cellular/quick-setup/texecom/GT+ Texecom ENG 2026 03 24.md>), [Inner Range Inception](<../alarm-communicators/cellular/quick-setup/innerrange inception/GT+ Innerrange Inception ENG 2026 03 24.md>), [Inner Range Integriti](<../alarm-communicators/cellular/quick-setup/innerrange integriti/GT+ Innerrange Integriti ENG 2026 03 24.md>). Any other panel: [Universal TIP/RING connection](../alarm-communicators/cellular/quick-setup/generic-dial-capture/index.md) |
| E16 communicator | By panel: [Paradox SP/MG](../alarm-communicators/ethernet/quick-setup/e16/paradox/index.md), [DSC PowerSeries](../alarm-communicators/ethernet/quick-setup/e16/dsc-pc585/index.md), [Honeywell Vista](../alarm-communicators/ethernet/quick-setup/e16/honeywell-vista/index.md), [Interlogix NX-4v2 / NX-6v2](../alarm-communicators/ethernet/quick-setup/e16/interlogix-nx-4v2-nx-6v2/index.md), [Interlogix NX-8v2](../alarm-communicators/ethernet/quick-setup/e16/interlogix-nx-8v2/index.md), [Texecom](../alarm-communicators/ethernet/quick-setup/e16/texecom/index.md), [Inner Range Inception](../alarm-communicators/ethernet/quick-setup/e16/innerrange-inception/index.md), [Inner Range Integriti](../alarm-communicators/ethernet/quick-setup/e16/innerrange-integriti/index.md) |
| E16T communicator | [E16T quick setup](../alarm-communicators/ethernet/quick-setup/e16t/index.md) |
| FLEXi SP3 control panel | [Recommended order of installation](../control-panels/sp3/index.md#31-recommended-order-of-installation), then [Linking the FLEXi SP3 to a Protegus2 account](../control-panels/sp3/index.md#41-linking-the-flexi-sp3-to-a-users-protegus2-account) |
| GATOR gate controller | [Quick set up of the controller](../gate-controllers/gator/index.md#3-quick-set-up-of-the-controller) |
| GATOR LTE, GATOR WiFi with iO4R | [Quick setup](../gate-controllers/gator-io4r/index.md) |

For other devices, see the device's manual.

1. On the home screen, tap **+** (with no systems yet: **Click plus to add a system**), or choose **Add new system** in the menu.
2. Tap **Scan QR code** and scan the code, or type the **Unique ID/IMEI** (an IMEI has 15 or 16 digits, a MAC address 12 characters). Tap **Next**.

    ![Protegus app 'Scan QR code' page for adding a system: empty Unique ID/IMEI field, OR, a Scan QR Code button, the note 'Scan the QR code or fill in the text field.' and a drawing of the product label with its QR code highlighted. Buttons: Cancel, Next.](../alarm-communicators/cellular/get/protegus-app/get-add-system-qr-phone.webp){ .trik-mob-img }

3. The app checks the device. If the device asks for its service access code, enter it.
4. Some communicators (GET, GT, GT+) then offer **Select the monitoring station**, to set up reporting with a template. If you only want the device in the app, choose **Add only to Protegus2**.
5. On **Add new system**, enter the system's **Name**, pick a background and check the time zone. Tap **Next**.

    ![Protegus app 'Add new system' page: Name GET, a Background colour circle and Time zone Europe/Vilnius. Buttons: Cancel, Next.](../alarm-communicators/cellular/get/protegus-app/get-add-system-details-phone.webp){ .trik-mob-img }

6. If the app can't arm and disarm the panel directly, it shows **The system is not controlled remotely**. Tap **Continue** and add the areas that a device output will control: **Area number**, **Area name**, **Control with Protegus2** and the **Assigned Output**. The output must be wired to the panel's keyswitch zone; see the device's manual (for the GET: [Additional settings to arm/disarm the system using the control panel's keyswitch zone](../alarm-communicators/cellular/get/index.md#52-additional-settings-to-armdisarm-the-system-using-the-control-panels-keyswitch-zone)).

    ![Protegus app page 'The system is not controlled remotely': a communicator drawing beside a puzzled person, 'What do you need to know!' and the note that the output must be connected to the security system input terminal and Protegus2 configured to arm or disarm the system. Button: Continue.](../alarm-communicators/cellular/get/protegus-app/get-add-system-indirect-phone.webp){ .trik-mob-img }

7. At **System added successfully!**, tap **Personalize** to name the areas and zones now, or **Skip** (or **Finish**) to do it later.

For about a minute the home screen says "It may take up to 1 minute for your system to be fully operational."

<span id="add-system-offline"></span>

#### If the app says "Device is offline"

When the device doesn't answer, the app shows **Check device** with three checks:

1. Check that the Unique ID/IMEI is correct.
2. Check that the device's **POWER** indicator is solid green.
3. Check the **NETWORK** indicator.

![Protegus app 'Check device' page: Device is offline, Unique ID/IMEI 123456789012345, the three checks, a Retry button, then OR and two 'Start WiFi configuration' buttons for WP17 and SP3, and Cancel.](./protegus-app/get-add-system-offline-phone.webp){ .trik-mob-img }

Then tap **Retry**. On a phone, a Wi-Fi device such as the FLEXi SP3 can be connected to Wi-Fi from here: tap **Start WiFi configuration**.

#### Messages when adding a system

| Message | What it means |
|---|---|
| Invalid Unique ID/IMEI | The ID is mistyped or too short. |
| System already exists. | The device is already registered in Protegus. Ask its owner to hand it over or invite you. |
| Access denied. Unable to add new system. Device with provided unique ID belongs to a different company. | The device belongs to a security company's account. Contact that company. |
| This device is used by system … in …. Only the owner of that system can move it here. | The device is registered in another Protegus region or in the older Protegus. See [below](#other-region). |
| This device is currently working in …, but we could not verify its owner there. | Protegus couldn't check who owns the device in the other region. Try again later, or [write to support](#support-ticket). |
| Device is currently working in …, however we cannot transfer it here due to unsupported firmware version | The firmware in the device doesn't support the move. See [below](#other-region). |
| Invalid Protegus2 service access code. Please change it in 'System information'. | The service access code doesn't match the device's. |
| Device has no areas, please contact your installer. | The panel reported no areas. |
| Some data could not be read. Your "PC Download" code may be incorrect. | The communicator couldn't read the panel; check the PC download code in the device settings. |

<span id="other-region"></span>

#### The device is in Europe v1 or another region

Protegus runs in separate regions: **Europe v2**, **North America v2** and **Asia v2**. **Europe v1** is the older Protegus. A device works in one of them at a time. If yours is connected to another one, the app finds out when you add the device:

- **You own its system there, with the same email address.** If the app opens **Transfer device**, check the region under "Your device is currently working in" and the system under "There is an active system", then tap **Transfer** and finish adding the device as a new system. The old system stops working once the device has moved.
- **The system there is under another email address of yours.** Log in to Protegus2 with that address, in the region where you want to use the device, then add the device. If you have no account there with that address, create one.
- **The system there belongs to someone else.** The app says "Only the owner of that system can move it here." Ask the owner to delete the system there, then add the device again. The app says the same if the system has no owner and stayed with a company: ask the company.
- **Nobody has a system for it there.** The app tries to move the device by itself while you add it. The device must be online, and its firmware must support the move.
- **"… we cannot transfer it here due to unsupported firmware version".** If there is newer firmware for the device, update it as the device's manual describes and add the device again. If there isn't, or the message comes back, [write to support](#support-ticket).

If a system you already have is offline and Protegus finds its device online in another region, the home screen asks "Your device is in another region, would you like to transfer it into your current region?" Tap **Yes** if you want to use it here. The app waits up to a minute for the system to come online. If the move fails, try again later or [write to support](#support-ticket).

<span id="home-screen"></span>

## The home screen

When you log in, the app opens your system's home screen. If you have more than one system, it opens the one you used last.

![Protegus app home screen of 'Sample system' as the owner sees it: the menu icon at the top left, a tool icon and a three-dot menu at the top right; 'Online' with a network icon; the five latest events with View more; area Home, Armed, and area Garage, Ready to arm, Disarmed, each with the buttons Sleep, Arm, Disarm and Stay.](./protegus-app/protegus-home-general-phone.webp){ .trik-mob-img }

From the top:

- **☰** opens the menu; see [Switch between systems](#switch-systems).
- **⋮** opens **Edit home screen** and **System configuration** (the system's **Settings**). If the system has an installer, a tool icon beside it asks them for help; see [Ask your installer for help](#installer-assistance).
- Under the system's name, **Online** or **Offline**. Tap it to see the connection type and signal strength.
- **Trouble:** appears when the system reports a trouble. Tap it to see the troubles and the open zones.
- Then the blocks: **Events** (see [Events and notifications](#events)), the areas (see [Arming and disarming](#arming)), **PGM Outputs** (see [Controlling outputs](#outputs)), **Temperature sensors**, **Video** (the cameras' live view), **Thermostats**, and on some communicators **Device status**. A block appears only if the system has it and you may see it.

To refresh the screen, pull it down until "Release to refresh." appears, then let go. Changes of state, such as an area being armed at the keypad, also appear by themselves.

<span id="switch-systems"></span>

### Switch between systems

Open the menu (☰). Your systems are listed under the open one; tap another to open it. If the list is hidden, tap the open system's name.

![Protegus app side menu of an ordinary user: Sample owner, General user; Dashboard; Add new system; the system list with Sample system (open) and Summer house, which shows an unlocked padlock; then Events, Users, Settings and Cameras; at the bottom Device configuration, Help and App settings.](./protegus-app/protegus-menu-general-phone.webp){ .trik-mob-img }

A system with one area shows its state on its icon. Tap the icon for its **Arm** and **Disarm** buttons (and **Stay** and **Sleep**, where the panel has them).

Below the list are the open system's pages: **Events**, **Users**, **Outputs**, **Temperature sensors**, **Settings** and **Cameras**, each if the system has it and you may see it. **Dashboard** is a page you arrange yourself from widgets (areas, outputs, cameras, sensors, events). Tap your name at the top for **Account settings**, **Change account** and **Log out**; see [Account, help and support](#account-help).

<span id="edit-home-screen"></span>

### Change what the home screen shows

1. Tap **⋮** → **Edit home screen**.

    ![Protegus app 'Edit home screen': ticked blocks Events (5), Areas (2/2), PGM Outputs (0/0) and Video (0/0), each with up and down arrows on the right; Cancel and Confirm at the bottom.](./protegus-app/protegus-edit-home-phone.webp){ .trik-mob-img }

2. Untick a block to hide it. To move a block, drag it by the arrows on its right.
3. Tap a block's name to choose which areas, outputs, sensors, cameras or thermostats it shows. Under **Events**, set **Events to show** (1 to 20); on systems with a VideoHub, **Compact view (no snapshots)** leaves out the pictures.
4. Tap **Confirm**.

The layout is saved with your account for this system, so your other phones show it too. **Events to show** and **Compact view** are kept on this phone or browser only. There is no reset button: to undo, tick the blocks again.

Only ordinary user accounts have **Edit home screen**. Installer and company accounts always see every block.

<span id="offline"></span>

### When the system is offline

**Offline** under the system's name means the device isn't connected to Protegus. Until it is back, the app can't arm, disarm or switch outputs, and says "System is Offline, please try again or check connection". Check the device's power and internet connection, or ask your installer.

Two other messages can appear above the blocks:

| Message | What it means | What to do |
|---|---|---|
| No response from security panel. Please check that PC download password matches on both, panel and the transmitter. | The device is online, but the control panel doesn't answer it. | Ask your installer to check the connection between the device and the panel. |
| Invalid Protegus2 service access code. Please change it in 'System information'. | The service access code saved in the app doesn't match the device's. | Enter the right code in [System information](#system-information). |

<span id="arming"></span>

## Arming and disarming

You can arm and disarm an area in three places:

- on the area's card on the home screen;
- on the area's own screen (tap the card);
- in the system list, if the system has only one area.

![Protegus app home screen of 'Sample system', Online: the latest events 'Area disarmed, Garage, 17:18' and 'Area armed, Garage, 07:42' with View more; area Home, Armed, with buttons Sleep, Armed (highlighted), Disarm and Stay; area Garage, Ready to arm, Disarmed, with buttons Sleep, Arm, Disarm (highlighted) and Stay.](./protegus-app/protegus-home-areas-phone.webp){ .trik-mob-img }

The buttons are **Arm**, **Disarm**, **Stay** and **Sleep**. On DSC panels, **Away** replaces **Sleep**. What **Stay** and **Sleep** protect is set in the control panel, so see the panel's own manual (for the FLEXi SP3: [FLEXi SP3 user guide](../control-panels/sp3/paradox-user-guide/index.md)).

**Stay** and **Sleep** appear only when the app controls the panel directly. If the area is controlled through one of the device's outputs (wired to the panel's keyswitch zone; see [Add a new system](#add-system)), the app shows only **Arm** and **Disarm**, and it never asks for a keypad code. If an area has neither, its screen shows **Click to assign Output** instead of the buttons.

### Arm or disarm an area

1. Tap **Arm**, **Stay**, **Sleep** or **Disarm** on the area's card or screen.

    ![Protegus app screen of area Garage: buttons Sleep, Arm, Disarm and Stay, a Zone statuses link, and Events for Today: Area disarmed 17:18 and Area armed 07:42, with a More button.](./protegus-app/protegus-area-view-phone.webp){ .trik-mob-img }

2. If the app asks for the code (**Enter keypad code**), enter a user code that the control panel accepts for this area and tap enter. To skip this step next time, tick **Remember** first.

    ![Protegus app keypad over the Garage area screen: 'Enter keypad code' with an empty field and a show-code eye icon, an unticked Remember box, digits 0 to 9, a delete key and a green enter arrow.](./protegus-app/protegus-area-keypad-phone.webp){ .trik-mob-img }

3. While the command is on its way, the button shows loading dots and the area shows **Arming…** or **Disarming…**.
4. When the panel confirms, the area shows its new state: **Armed**, **Staying**, **Sleeping** (or **Away**), or **Disarmed**.

If the panel doesn't confirm within about two minutes, the area shows **Unknown**.

Under the area name, a disarmed area shows **Ready to arm**, or **Not ready** with the number of open zones.

<span id="arming-keypad-code"></span>

### The keypad code

The code is one of the control panel's user codes, 4 or 6 digits long. It is not your Protegus password.

When you tick **Remember**, the code is saved for your account and this area after the first successful command, and the app stops asking for it. Other users of the system save their own codes. To clear a saved code, open the area and tap **Forget PIN**.

![Protegus app screen of area Garage with a saved code: 'Forget PIN' at the top right above the Sleep, Arm, Disarm and Stay buttons.](./protegus-app/protegus-area-forget-pin-phone.webp){ .trik-mob-img }

--8<-- "en/faq/index.md:protegus-incorrect-keypad-code"

### When zones are open

If a zone is open or in fault when you arm, the panel refuses. The app then opens **Bypass failed zones** with a list of the open zones.

1. Select the zones to bypass, or tick **Select all**.
2. Tap **Confirm**. The app bypasses the selected zones and sends the arm command again.

![Protegus app 'Bypass failed zones' panel: unticked boxes for Select all, Back door and Garage window, and the buttons Cancel and Confirm.](./protegus-app/protegus-area-bypass-zones-phone.webp){ .trik-mob-img }

Tap **Cancel** to leave the area as it was. A bypassed zone does not cause an alarm, so bypass only zones you know are safe to leave unprotected.

You can also bypass zones before arming: on the area's screen, tap **Zone statuses** (shown only when the app controls the panel directly). The **Zone status / bypass** list shows each zone's state and a switch to bypass it.

![Protegus app 'Zone status / bypass' list: zone 3 Garage door closed, zone 4 Back door open (red exclamation mark), zone 5 Garage window bypassed (switch on), zone 6 Garage motion closed.](./protegus-app/protegus-zone-status-list-phone.webp){ .trik-mob-img }

Bypass from the list works only if the panel allows bypass and your user may control zones. It isn't available on G16T, E16T and FireCom. On DSC panels the app can't show whether a zone is bypassed, even when the bypass works.

### When an area is in alarm

For up to five minutes after an alarm, the area shows **Take action**, if the panel supports it. Tap it to choose:

- **Disarm**;
- **Silence siren**: stops the siren;
- **Cancel alarm**: clears the alarm in the panel and in the app;
- **Reset fire detectors** (fire alarms only, if the panel supports it).

<span id="linked-areas"></span>

### Linked areas

An area can arm or disarm other areas with it: **Autoarm this area when arming area** and **Autodisarm when disarming area** are set in the area's settings. An area with linked areas shows a chain icon. If a linked area can't change state, the app lists it under **Failed areas** with the reason.

<span id="arming-schedule"></span>

### Can the app arm the system at a set time?

The app has no timer of its own. The schedule has to be set in the control panel:

- **FLEXi SP3:** open **Advanced settings → System options → Schedulers**. Set the area, the time, the days of the week and the action (arm, stay, sleep or disarm), switch the schedule on and tap **Write**. You need **Edit** permission for **Advanced settings**, and the panel must be online with firmware 1.12 or later. See **Schedulers** in the SP3 manual's [System options](../control-panels/sp3/index.md#52-system-options).
- **Another make of panel with a GET, GT, GT+ or E16 communicator:** check the panel's own manual for automatic arming and set it up in the panel. The app shows the area as armed when the panel reports it.

<span id="arming-fails"></span>

### Why does arming or disarming fail?

The app shows the reason. The panel-side messages can differ slightly by panel.

| Message | What it means | What to do |
|---|---|---|
| Incorrect keypad code. Please try again. | The panel rejected the code. | Enter a valid user code; see [The keypad code](#arming-keypad-code). |
| **Bypass failed zones** opens | Zones are open or in fault. | Close them, or bypass them. |
| System is Offline, please try again or check connection | The device isn't connected to Protegus. | Check the device's power and connection. |
| Device could not process request, it may have been malformed | The panel refused the command. | Try again. If it repeats, contact your installer. |
| The device responded, that system status has not changed, therefore disarming has failed. | The panel answered but didn't disarm. | Try again, or disarm at the keypad. |
| Sorry, you can not change area status. Please contact your Installer. | The area is disabled or not set up in the panel. | Contact your installer. |
| You do not have permission to perform this operation. | Your user may not control this area. | Ask the system's owner for the right. |
| The operation is currently in progress. Wait for it to finish. | Another command to this system is still running. | Wait, then try again. |
| No internet connection, or Connection is unstable. Request sent 3 times but still failed. Please try again. | Your phone can't reach Protegus. | Check the phone's internet connection. |

<span id="sos"></span>

### The SOS button

> [!WARNING]
> **SOS** doesn't call the emergency number. If you are in danger, call it yourself.

**SOS** on the home screen sends a panic request from your phone to Protegus. A security company can switch it on for the systems it looks after. You see the button only if:

- your system belongs to a company in Protegus that has switched SOS on;
- your account has the right to use it, and, if your account belongs to a company, your membership there is active;
- the system has areas (GATOR gate controllers don't have the button).

If you don't see **SOS** and want it, or if nothing happens when you tap it, ask the company that looks after your system. To send an SOS, your account needs access to at least one area.

1. Tap **SOS**.
2. **You see one area:** "SOS will be sent after" counts down 4 seconds, then the app sends the request. Tap **Cancel** before that to stop it.
   **You see several areas:** the app asks you to **Choose area** and sends the request as soon as you tap one, without a countdown.
3. "SOS has been sent" means that Protegus has accepted the request. It doesn't mean that someone has seen it. Whether it is listed in the events and whether it goes to a monitoring station are two separate settings of the company; ask the company how it responds.

**Your location.** If **Send GPS with SOS click** is on in **System information** (some accounts see it as **System features → SOS with GPS**), the phone app can report your location as soon as you tap **SOS**, even if you then cancel. The phone may ask for permission to use the location first.

**The siren.** The **SOS** button doesn't switch it on. The control panel's own panic function does, if it is set to an audible alarm. For the FLEXi SP3 keypad, see **Panic alarm type** in the SP3 manual, under [Modules](../control-panels/sp3/index.md#55-modules).

<span id="outputs"></span>

## Controlling outputs

Outputs (PGM) switch whatever is wired to the device: a gate, a garage door, lights. They are on the home screen under **PGM Outputs**, and in the menu under **Outputs**.

### Switch an output

Tap the output's button. While the command is on its way, loading dots replace the icon, and further taps wait their turn.

![Protegus app home screen of 'Sample system': the latest events, areas Home (Armed) and Garage (Disarmed), and below them two output buttons, Gate with a gate icon and Garden lights with a lit bulb icon.](./protegus-app/protegus-home-outputs-phone.webp){ .trik-mob-img }

- **Level** output: each tap switches it on or off. The icon then shows the state the device reported.
- **Pulse** output: a tap switches it on for its pulse time, and it switches off by itself. A circle counts down the seconds left. Tapping again during the countdown switches it off early.

The icon shows the output's state as the device reports it, not whether the gate or door really moved.

Press and hold a button for **Edit** (the output's settings) and **Resize** (the button's size on the home screen). To choose which outputs the home screen shows, tap **⋮** → **Edit home screen** and then **PGM Outputs**; see [Change what the home screen shows](#edit-home-screen).

An output that arms and disarms an area is not shown as a button. You arm that area with its own buttons; see [Arming and disarming](#arming).

<span id="output-settings"></span>

### Output settings

Open the menu, tap **Settings → Outputs** and tap the output:

- **Output name** and its icon: tap the icon to **Choose an icon**.
- **Pulse**, with **Pulse interval in seconds** (a new output starts at 3 seconds), or **Level**.

![Protegus app output page 'Gate': Output number 1, Output name Gate with a gate icon on the right, Pulse selected with Pulse interval in seconds 3, Level not selected; Cancel and Save at the bottom.](./protegus-app/protegus-output-settings-phone.webp){ .trik-mob-img }

Tap **Save**. Only users allowed to edit outputs can change them. On GATOR gate controllers you can also add and delete outputs here, and their schedules are in **Advanced settings**.

### Who can control which outputs

The system's owner can control every output. For each other user, the owner chooses in that user's settings: under **Allow to control outputs** there is a switch for every output. On FLEXi panels, turn on **Can control outputs** first. See [What a user may do](#user-permissions).

On a GATOR with advanced gate monitoring, switching the gate while a safety input is bypassed asks for **Safety Confirmation Required**: confirm that you have checked the gate area is clear.

<span id="outputs-fail"></span>

### Why does switching an output fail?

| Message | What it means | What to do |
|---|---|---|
| You do not have permission to perform this operation., or Access denied. You do not have permission to perform this operation. | Your user may not control this output. | Ask the system's owner for the right. |
| System is Offline, please try again or check connection | The device isn't connected to Protegus. | Check the device's power and connection. |
| Failed to change status. Make sure device is online or try again later. | The device didn't answer. | Try again in a moment. |
| There is no such user in the device, or This user does not have permission to control the device | The device itself refused the command for your user. | Ask the system's owner or installer to check your user in the device. |
| No internet connection, or Connection is unstable. Request sent 3 times but still failed. Please try again. | Your phone can't reach Protegus. | Check the phone's internet connection. |

<span id="system-settings"></span>

## System settings

Open the menu (☰) and tap **Settings**, or on the home screen tap **⋮** → **System configuration**. The page shows only what the system has and what you may see.

![Protegus app 'Configure Sample system' settings list: System information, Notifications, Areas, Zones, Outputs, Users, Cameras, Advanced settings, then Transfer system, System out of sync? and Delete system.](./protegus-app/protegus-system-settings-phone.webp){ .trik-mob-img }

| Item | What it is for |
|---|---|
| **System information** | The system's name, address, time zone and service access code; see below. |
| **Notifications** | See [Set up notifications](#notifications). |
| **Areas** (on FC, **Groups**) | Area names and linked areas; see below. |
| **Zones** (on GV17 and WP17, **Inputs**) | Zone names, their areas and cameras; see below. |
| **Outputs** | See [Output settings](#output-settings). |
| **Devices** | The panel's wireless devices. Shown on panels with wireless devices. |
| **Temperature sensors** | Sensor names and limits, and thermostats; see below. |
| **Reset fire sensors** | See below. |
| **Users** | See [Users and permissions](#users). |
| **Cameras** | See below. |
| **Advanced settings** | See [Advanced settings](#advanced-settings). |
| **Transfer system** | Hands the system over to another person; see [The system was handed over to you](#ownership-transfer). |
| **System out of sync?** | See below. |
| **Delete system** | See below. |

Only the owner and the installer can change areas, zones, cameras, sensors and the system information. Other users see these pages read-only and don't have **System out of sync?** or **Reset fire sensors**. Each user sets their own **Notifications**. For **Users** and **Advanced settings**, see [What a user may do](#user-permissions).

<span id="system-information"></span>

### System information

- **Name**, **Address** and **Time zone**: change them and tap **Save**.
- **Service Access code**: the device's Protegus service access code, 6 digits. If the app says "Invalid Protegus2 service access code. Please change it in 'System information'.", enter the code that is set in the device.
- **Unique ID/IMEI**: the device's identifier. Tap it to copy it. It can't be changed.
- **Ownership**: the company the system belongs to, if any. If you can't open the user list, the owner's name, email and phone are shown here.

Other users don't see the service access code and the Unique ID.

### Areas

Tap an area to change its **Area name**, then tap **Save**. Two more settings link areas together (see [Linked areas](#linked-areas)):

- **Autoarm this area when arming area**: choose another area. When it is armed, this area is armed too.
- **Autodisarm when disarming area**: this area is also disarmed with it.

If the device arms the panel through one of its outputs, **Control with Protegus2** sets which: choose the **Assigned Output** and whether it gives a **Pulse** (for **Pulse interval in seconds**) or a **Level**.

On most panels the app controls directly, the areas come from the panel, so you can rename them but not add or delete them. On other systems, **+** adds an area and the bin icon deletes one; the app asks "Are you sure you want to delete this area?" first.

### Zones

Tap a zone to change its **Zone name** and, under **Select Areas this zone belongs to**, its areas (at least one). Under **Assign cameras to** and the zone's name, you can link one camera to the zone: an alarm in the zone then opens that camera's live view.

If you may bypass zones, the zone's page also has **Bypass** or **Cancel zone bypass**.

Zone types and delays are set in the panel itself, in **Advanced settings** or TrikdisConfig; see the device's manual.

The bin icon removes a zone at once, without asking. On panels the app controls directly, it only hides the zone in the app: tap **+** and pick the zone to show it again.

### Cameras

Tap **+**, then:

- **Add camera** to enter a camera yourself: **Camera name**, **Protocol** (https://, http:// or rtsp://), **Camera IP address**, **Port**, **Camera user name**, **Camera user password** and **Live stream path**. You can paste the camera's full link instead; the fields then fill in by themselves.
- **Detect local cameras** or **Pair VideoHub to system**, to add cameras through a TRIKDIS VideoHub; see the [VideoHub manual](../video-verification/videohub/index.md).

On the camera's page you can also link it to zones. HTTP and HTTPS streams open in a separate window (in a browser, in a new tab). The live view is in the home screen's **Video** block. To delete a camera, open it and tap **Delete** at the top; the app doesn't ask first.

### Temperature sensors and fire sensors

**Temperature sensors** lists the system's sensors, and its thermostats where the panel has them. Tap a sensor to rename it; on FLEXi SP3 and FC panels you can also set its high and low temperature limits for notifications.

**Reset fire sensors** resets the fire detectors after a fire alarm. First check all the sensors and make sure there is no fire, then tap **Reset fire detectors**. The app sends the command at once, without asking.

<span id="out-of-sync"></span>

### System out of sync?

Protegus keeps the app in step with the device by itself. If names, states or values in the app still differ from the device, tap **System out of sync?** → **Sync**. The app reads them from the device again, which can take a few minutes. If it hasn't finished after 3 minutes, the app says "Synchronization is taking longer than expected."

<span id="delete-system"></span>

### Delete system

As the owner, tap **Delete system** → **Yes delete**. The system is deleted for good, for everyone: its areas, zones, outputs and events are removed, and all its users lose it from their app.

If the system has an active subscription, the app first asks whether to cancel it. **Yes** cancels the subscription and then deletes the system. **No** deletes the system and leaves the subscription running.

If you aren't the owner, **Delete system** removes only you; see [Leave a system](#leave-system).

<span id="advanced-settings"></span>

## Advanced settings

**Advanced settings** is the device's own configuration, the same settings as in TrikdisConfig, changed over the internet. It is meant for installers. Each device's manual describes its settings; see [Settings in each device's manual](#device-settings-manuals).

### Open Advanced settings

The device must be online and added to the app.

1. Open the system, open the menu (☰ at the top left) and tap **Settings**. On a computer, **Advanced settings** is in the system's menu on the left.

    ![Protegus app side menu inside a system: the user Sample Installer with the Installer role, Dashboard, Add new system, Exit the system, the system card 'Sample system, Online, Address: Sample street 1', then Events, Users, Outputs, Settings and Cameras, and at the bottom Device configuration, Help and App settings.](./protegus-app/protegus-menu-phone.webp){ .trik-mob-img }

2. Tap **Advanced settings**. If it isn't in the list, see [Who can open Advanced settings](#who-can-configure).

3. The first time, the app shows **Proceed with Caution**. Tap **Accept the risk and continue**. Tick **Do not show this again.** to skip it next time on this phone or browser.

    ![Protegus app, Advanced settings: 'Proceed with Caution' warning that these settings are for professionals only, with a 'Do not show this again.' checkbox and the 'Accept the risk and continue' button.](../alarm-communicators/cellular/get/protegus-app/get-advanced-intro-phone.webp){ .trik-mob-img }

4. If the system has related systems, the app asks "Your system has related systems. Please choose which one you would like to configure." Tap **Main**, or the **Related** system with its IMEI.
5. If the app asks for the **Service Access code**, enter the device's Protegus cloud access code (6 digits, 123456 by default).
6. The device's settings menu opens. Tap **Read** to load the settings from the device, if the app hasn't read them already.

    ![Protegus app, Advanced settings menu for a GET communicator: device card with Unique ID, serial number, boot and firmware versions; Read and Write buttons; menu items System options, Panel settings, Reporting to CMS, User reporting, Network settings, IN/OUT and System events.](../alarm-communicators/cellular/get/protegus-app/get-menu-phone.webp){ .trik-mob-img }

7. The app first tries the device's default administrator code. If the device doesn't accept it, the app asks for the **Configuration access code**: enter the administrator code or the installer code.
8. Change the settings, then tap **Write** to save them to the device. The app confirms "Device configuration was written successfully."

If you leave with changes that aren't written, the app asks **Leave configuration?** Tap **Write and leave** to save them, or **Leave without saving**.

**Without a system in the app.** **Device configuration**, at the bottom of the menu, opens a device's settings by its Unique ID without adding it to your account. Enter the IMEI or MAC address under **Enter the Unique ID for remote configuration** and tap **Read**; the app asks for the codes as above. In a computer browser that supports it, a device connected by USB can be configured there too (**USB Device Configuration**).

### Administrator code and installer code

The **administrator code** gives full access. The **installer code** gives limited access: the settings the administrator didn't allow the installer to change are read-only. The default administrator code is 123456 (on VideoHub, 12345678). Change it, so that only you have full access; see the device's manual.

--8<-- "en/faq/index.md:protegus-installer-restrictions"

<span id="who-can-configure"></span>

### Who can open Advanced settings

**Advanced settings** is shown when all of these are true:

- The device supports it. For a device the app can't configure, it says "Not supported".
- Your user in this system has the **Advanced settings** permission: **View** opens it, **Edit** lets you change settings.
- If you work for a company in Protegus, the company's account is active.

If you don't see it, ask the system's owner to switch on **Can access adv. settings** for you; see [What a user may do](#user-permissions).

<span id="advanced-messages"></span>

### Messages in Advanced settings

| Message | What it means | What to do |
|---|---|---|
| Incorrect access code | The device didn't accept the configuration access code. | Enter the administrator or installer code set in the device. |
| Invalid Protegus2 service access code. Please change it in 'System information'. | The Protegus cloud access code saved for this system doesn't match the device. | Enter the device's cloud access code under **Settings → System information**. |
| Not supported | The app can't configure this device. | Use TrikdisConfig. |

<span id="device-settings-manuals"></span>

### Settings in each device's manual

| Device | Where its settings are described |
|---|---|
| GET communicator | [Quick configuration](../alarm-communicators/cellular/get/index.md#2-quick-configuration) and the "Protegus app" tabs further on |
| FLEXi SP3 control panel | [Setting parameters](../control-panels/sp3/index.md#5-setting-parameters) |
| VideoHub | [Settings in the Protegus app](../video-verification/videohub/index.md#13-settings-in-the-protegus-app) |

Other devices' manuals describe the settings in TrikdisConfig. The app shows the same settings under the same names.

**Schedules and holidays.** They are in the device's settings, not on the home screen:

| Device | In Advanced settings |
|---|---|
| FLEXi SP3 | **System options → Schedulers**, and **System options → Holidays** |
| GATOR | **IN/OUT → Scheduler** for the outputs, **IN/OUT → Holidays** for the holiday dates and hours, and **Users → Scheduler** for the times when users may control the gate |

On the GATOR, switch the holiday on under **IN/OUT → Holidays**, then open the output schedule and choose its **Holiday mode**. To use the holiday's own hours, also turn on **When holidays arrives** there. A schedule works only where it is assigned: an output schedule to an output, a user schedule to a user. Tap **Write** to save the changes to the device.

<span id="users"></span>

## Users and permissions

The **Users** list holds everyone who uses the system: the owner, and the users stored in the device. A user with an email address has the system in their own Protegus app. A user without one is a user of the device only, with a keypad code or a phone number.

### Open the user list

Open the menu (☰) and tap **Users**, or open **Settings → Users**.

![Protegus app 'Users' page: under Owner, Sample owner, owner@example.com; under Users, with sort and search icons, 1 Sample owner owner@example.com, 2 Sample user user@example.com and 3 Sample guest <no email>; a round + button at the bottom right.](./protegus-app/protegus-users-list-phone.webp){ .trik-mob-img }

- **Owner** is the system's owner in Protegus.
- **Users** lists the users stored in the device. The number before a name is the user's number in the device. **Inactive** marks a user who is switched off; **&lt;no email&gt;**, a user without a Protegus account.
- Some devices list **Device administrators**, or on FLEXi panels **Supervisors**, separately.

### Add a user

1. On the user list, tap **+**.
2. Enter the person's **Email**, so that the system appears in their app, and their **Name**. **Phone number** is optional.
3. Depending on the device, the page also asks for the user's **Code** (the keypad code, 4 or 6 digits) and their **User number in the list of users of the security panel**.
4. Choose what the user may do, and which areas and outputs they control (see the next section).
5. Tap **Add user**.

![Protegus app 'Edit user' page with Delete at the top: Email user@example.com, Name Sample user, an empty Phone number, User number in the list of users of the security panel 2; switches Can edit user list off, Can see events on, Can bypass zones on, Can access adv. settings off; under Allow to control areas, Home on and Garage off; under Allow to control outputs, Gate on; Cancel and Save at the bottom.](./protegus-app/protegus-user-edit-phone.webp){ .trik-mob-img }

On most devices the app writes the user to the device itself, so the device must be online. If the app writes the code to the control panel (**Program panel code**), it first asks for the panel's **Master code**, and the system must be disarmed.

If the email isn't registered in Protegus yet, the person receives an invitation; see [You were invited to a system](#invited).

<span id="user-limits"></span>

### More phone numbers, and how many users a system can have

**A second phone number for opening a gate by a call.** On a GATOR with a SIM card, each user has one **Phone number or RFID code**. Add another user for the second number and allow the output that opens the gate. If the user may control more than one output, also select the gate's output under **Automatic call control**, in **Advanced settings → Users**. If this user only calls and doesn't use the app, leave **Email** empty.

**How many users.** The device sets the limit, so it can't be raised in the app. It is in the device's manual: for example, 40 user codes on the FLEXi SP3, and 1000 user phone numbers and 7 administrators on the GATOR with a SIM card. When the list is full, the app shows a message such as "Users list is full", or **+** can't be tapped. Delete a user you no longer need. Administrators and supervisors have limits of their own: free a place of the kind the message names.

<span id="user-permissions"></span>

### What a user may do

| Setting | What it allows |
|---|---|
| **Can edit user list** | Add, change and delete the system's users. |
| **Can see events** | See the system's events. |
| **Can bypass zones** | Bypass zones. Shown if the panel supports bypass. |
| **Can access adv. settings** | Open **Advanced settings**; see [Who can open Advanced settings](#who-can-configure). |
| **Is device administrator**, or on FLEXi panels **Is supervisor** | Makes the user one of the device's own administrators (on FLEXi panels, a supervisor). What an administrator may do on the device is in the device's manual. Shown on some devices. |
| **Allow to control areas** | Arm and disarm each area that is switched on. |
| **Allow to control outputs** | Switch each output that is switched on. On FLEXi panels, **Can control outputs** must be on first. |

The first four settings need an email address: without one, the user has no Protegus account to give them to.

You can give another user only the rights, areas and outputs you have yourself; the owner has them all. Nobody can change their own first four settings, the owner included. The owner can change their own areas, outputs and device administrator setting; other users can't. Whoever may edit the user list can always take a right, area or output away from another user.

On FLEXi panels, a user in a user group gets the group's permissions; the app then says so, and the user's areas and outputs can be changed only in **Advanced settings**.

### Change or delete a user

Tap the user, make the changes and tap **Save**.

To delete the user, open them and tap **Delete** at the top. The person then no longer sees the system in their app. The app doesn't ask for confirmation. If the page shows **Program panel code**, switch it on before you tap **Delete**: the app then asks for the panel's **Master code** and removes the user from the control panel too. Without it, the user and their code stay in the control panel.

### Hide your details from other users

As the owner, tap your own name under **Owner** to open **Privacy settings**. **Hide my email**, **Hide my name** and **Hide my phone** each have a switch **for Administrators** and **for Users**. Tap **Save**. Other users then see "&lt;hidden&gt;" instead.

<span id="leave-system"></span>

### Leave a system

If you aren't the owner and **Delete system** is in the system's **Settings**, it removes only you: the app asks "Are you sure you want to be removed from this system?". Tap **Yes, remove me**. The system stays for everyone else. If the owner uses **Delete system**, the system is deleted for all its users.

<span id="user-messages"></span>

### Messages about users

| Message | What it means | What to do |
|---|---|---|
| Must enter at least one of these fields: email, phone or code. | The user has no details. | Enter an email, a phone number or a code. |
| There is already a user with the same e-mail address. | That email belongs to another user of this system. | Edit that user instead. |
| This position is already assigned to another user. | The user number is taken. | Choose a free number. |
| Invalid user code | The code isn't 4 or 6 digits. | Enter a 4- or 6-digit code. |
| Code has not been assigned. User will not be able to arm/disarm system unless you assign him a code. Continue anyway? | The user has no keypad code. | Tap **Yes** to add them anyway, or enter a code. |
| Users list is full, or Maximum of 8 supervisors reached. | The device has no free place for another user, or for another supervisor. | Delete a user, or remove a supervisor, first. |
| System must be disarmed before changes can be made | The app writes the change to the panel. | Disarm the system, then save. |
| Access denied. You do not have permission to perform this operation. | You tried to give a right, area or output you don't have, or to change your own. | Ask the system's owner. |
| System is Offline, please try again or check connection | The device isn't connected, so the user can't be written to it. | Check the device's power and connection. |

<span id="events"></span>

## Events and notifications

The app keeps a list of what happened in the system: arming and disarming, alarms, faults and other events. It can also notify you about them on your phone.

### See the events

The home screen shows the newest events under **Events**. Tap **View more**, or open the menu (☰) and tap **Events**, for the full list.

![Protegus app 'Events' page: Window last refresh with the date and time; under Today, Area armed Home 08:05, Area armed Garage 07:42 and Area disarmed Home 06:50; under Yesterday, Area armed Home 22:30, Area disarmed Home 18:06, Zone Front door alarm Home 18:05 with a red bell icon, Area disarmed Garage 17:18, Area armed Home 08:10 and Area armed Garage 07:45; a three-dot menu at the top right.](./protegus-app/protegus-events-phone.webp){ .trik-mob-img }

- Events are grouped by day (**Today**, **Yesterday**, then the date), newest first.
- Each row shows the event, the area it belongs to, and the time. Times are in your phone's time zone.
- If a camera took a snapshot for the event, the snapshot replaces the icon. A pin icon means the event has a location: tap it to open the map.
- Scroll down to load older events. The list goes back about a month.
- Pull the list down to refresh it. New events also appear by themselves while the list is open.

An area's page and a GATOR output's page show their own latest events. Tap **More** there for the full list.

### Open an event

- **Video alarm** (from a camera): opens **Event view** with the pictures and the clip the camera recorded, on tabs such as **Snapshot**, **Preview** and **Video**. "No visual data available" means the camera sent nothing for this event.
- **Alarm in a zone that has a camera**: opens that camera's live view.
- Other events have no further details.

### Hide or show event types

On the event list, tap **⋮** → **Hide/Show events**. Tick the event types to show (grouped under **Alarms**, **Faults**, **Power**, **Status** and **Other**) and tap **Save**.

This changes only what you see, in this system's lists and on its home screen. Other users' lists and all notifications stay the same. Installer and company accounts don't have this menu.

To change how many events the home screen shows, tap **⋮** → **Edit home screen** on the home screen and, under **Events**, set **Events to show** (1 to 20); see [Change what the home screen shows](#edit-home-screen).

### Who can see events

The owner and the system's installer see all its events. Other users see them if **Can see events** is switched on for them; see [What a user may do](#user-permissions). A user who may control only some areas sees the events of those areas, plus events that belong to no area.

Without the right, the home screen has no **Events** block and the menu has no **Events** item. The app shows no message about it.

<span id="notifications"></span>

### Set up notifications

Open the menu (☰), tap **Settings**, then **Notifications**.

![Protegus app 'Notifications' page: Allow notifications on, Notifications with sound on, Play alerts in DND mode off; below, event types with sliders: Alarm, Panic and Fire at Alerting notification, Arm, Disarm, Low power and Service at Standard notification, Restores and Test at Notification disabled.](./protegus-app/protegus-notifications-phone.webp){ .trik-mob-img }

| Switch | What it does |
|---|---|
| **Allow notifications** | Turns all notifications from this system on or off. |
| **Notifications with sound** | Notifications play a sound. Needs **Allow notifications**. |
| **Play alerts in DND mode** | Alerts play even when the phone is in Do Not Disturb mode. Needs both switches above. |

Below the switches, each event type has a slider with three positions:

- **Notification disabled**: no notification for this type.
- **Standard notification**: a notification with the normal sound.
- **Alerting notification**: a notification with the alert sound.

Changes are saved at once; there is no **Save** button. The settings are yours, for this system only: every user of the system sets their own, and they follow your account to any phone you log in on.

<span id="no-notifications"></span>

### Not getting notifications?

- Check that **Allow notifications** is on for that system and that the event type isn't set to **Notification disabled**.
- Check that the phone allows notifications from the Protegus app. On Android, the app warns "Notifications might be disabled for this app in your phone settings." Tap the phone icon next to it to open the phone's settings for the app. In the phone app, the menu (☰) → **App settings** opens them too.
- **Hide/Show events** doesn't change notifications, so an event type hidden from the list still sends them.
- In a web browser, the app shows the browser's own notifications only while its page is open, after you allow them in the browser.

Tapping a notification opens the system in the app.

<span id="codes"></span>

## Which code is which

The app asks for several different codes, and none can stand in for another: your Protegus password never arms the system, and a keypad code never logs you in.

| Code | What it is | Where the app asks for it | If it's wrong |
|---|---|---|---|
| **Password** | Your Protegus account's password. | [Log in](#log-in) | "Wrong password." |
| **Email address verification code** | 3 digits from the email Protegus sends when you register. | [Create an account](#register) | "Activation code is incorrect. Please correct it, alternatively you can click the link we have sent you by email." |
| **Verification code** | 6 digits from your authenticator app, or one of your recovery codes. | Logging in with [two-factor authentication](#two-factor) | "The code you entered is incorrect. Please try again." |
| **Keypad code** | One of the control panel's user codes, the code you type at the keypad. | Arming and disarming; see [The keypad code](#arming-keypad-code) | "Incorrect keypad code. Please try again." |
| **Master code** | The control panel's Master code. | Adding or deleting a user with **Program panel code**; see [Add a user](#users) | — |
| **Service Access code** | The device's Protegus service access code, 6 digits (123456 by default). Protegus needs it to reach the device. | [Add a new system](#add-system), [System information](#system-information) and [Advanced settings](#advanced-settings) | "Invalid Protegus2 service access code. Please change it in 'System information'." |
| **Configuration access code** | The device's administrator code or installer code. | [Advanced settings](#advanced-settings) and **Device configuration** | "Incorrect access code" |

<span id="account-help"></span>

## Account, help and support

### Account settings

Open the menu (☰), tap your name at the top, then **Account settings**.

- **Name**, **Phone number**, **Country** and **Date and time format**: change them and tap **Save**. The email address can't be changed here.
- **Language**: tap it, choose a language and tap **Save**.
- **Request account data**: prepares a copy of your account's data. When it is ready, the button becomes **Download**.
- **Change password**, **Two-factor authentication**, Face ID or fingerprint, and **Delete profile**: see [Getting started](#getting-started).

### Log out or switch accounts

Open the menu (☰), tap your name, then **Log out**. This logs out only this phone or browser; your other phones stay logged in. **Change account** and **Add account** are described in [Several accounts on one phone](#several-accounts).

On a phone, **App settings** at the bottom of the menu opens the phone's own settings for the Protegus app, for example to allow its notifications.

### Get help

Open the menu (☰) and tap **Help**:

- **Support ticket**: write to support; see below.
- **Setup & Installation Resources**: wiring schematics and installation guides on the TRIKDIS website.
- The app's **Version** and **Build**, and **What's new?**. When a newer version of the phone app is out, the page says "New version is available!"; restart the app to update it.
- The support contacts: those of the company your system belongs to, usually your installer's, or else TRIKDIS (support@trikdis.lt).

<span id="support-ticket"></span>

### Write to support

1. Open the menu (☰), tap **Help** → **Support ticket**.
2. Describe the problem under **Please describe your issue** and tap **Submit**.

The message goes to the support of the company your system belongs to, usually your installer; if it belongs to none, to the general Protegus support. The answer comes to your email.

The app sends only your text and which system is open. So that support can help at once, write:

- the system's name;
- when it happened, and what you did;
- the exact message the app showed;
- the app's **Version** and **Build**, from the **Help** page.

<span id="installer-assistance"></span>

### Ask your installer for help

As the owner of a system that has an installer, you can give the installer temporary access to it:

1. On the home screen, tap the tool icon at the top. **Request Installer Assistance** opens with your installer. To ask a different installer, tap **Change installer**.
2. Choose **Set access period for installer (in hours)**.
3. Describe the problem under **Please describe your issue** and tap **Request**. The app confirms "Access is provided to installer".

For that period the installer can see and change the whole system, as you can. The page then shows **Assistance in progress** with **Time left for assistance**; tap **Revoke access** to end it early.

<span id="troubleshooting"></span>

## Troubleshooting

| Problem | Where to look |
|---|---|
| The app doesn't open, or keeps loading | [The app doesn't load](#not-loading) |
| Can't log in, or "Wrong password." | [Log in](#log-in), [Forgot your password](#reset-password) |
| Lost the phone with the authenticator app | [Two-factor authentication](#two-factor) |
| The system isn't in my app | [Getting a system into the app](#get-a-system) |
| The device is in "Europe v1" or another region | [The device is in Europe v1 or another region](#other-region) |
| "Incorrect keypad code" | [The keypad code](#arming-keypad-code) |
| An area won't arm or disarm | [Why does arming or disarming fail?](#arming-fails) |
| No **SOS** button | [The SOS button](#sos) |
| An output doesn't switch | [Why does switching an output fail?](#outputs-fail) |
| The system shows **Offline** | [When the system is offline](#offline) |
| "Invalid Protegus2 service access code" | [System information](#system-information) |
| Names or states in the app differ from the device | [System out of sync?](#out-of-sync) |
| Notifications don't arrive | [Not getting notifications?](#no-notifications) |
| **Advanced settings** is missing | [Who can open Advanced settings](#who-can-configure) |
| "Incorrect access code" | [Messages in Advanced settings](#advanced-messages) |
| A user can't be added or changed | [Messages about users](#user-messages) |
| Which code does the app want? | [Which code is which](#codes) |
| Still stuck | [Write to support](#support-ticket) |

<span id="not-loading"></span>

### The app doesn't load

If the phone app stays on the loading screen or a blank page:

1. Open [web.protegus.app](https://web.protegus.app) in the phone's browser, choose your region and log in. If it works, you can use your systems there for now. (**Sign in with Apple** is only in the iPhone app; if that is how you log in, just check that the page opens.)
2. **It doesn't open in the browser either:** try another internet connection, for example mobile data instead of Wi-Fi.
3. **It opens in the browser:** close the phone app completely and open it again. Check in the phone's settings that Protegus may use mobile data, and look for an update in Google Play or the App Store.
4. If that doesn't help, delete the app and install it again. Your systems stay in your account, but you will have to log in again, so first make sure that you can (the browser in step 1 is a good test).
5. Still not loading? Write to [support@trikdis.lt](mailto:support@trikdis.lt) with your phone's model and its Android or iOS version.
