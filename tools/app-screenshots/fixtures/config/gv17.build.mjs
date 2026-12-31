// Builds gv17.json: a sample GATOR (GV17) configuration shaped like GET /v3/api/config/read `data` for the
// app's GV17 configurator (configurators/gv17, type GV17Device in models/types.ts).
//   node fixtures/config/gv17.build.mjs
// Read from the configurator's code (Protegus_v3 origin/master_eu, 2026-12-02), not from a real controller.
// Values follow the manual's TrikdisConfig screenshots (a controller reporting GV17_2200, bootloader 2.02,
// firmware 2.16) so the two tabs agree. Where those show an empty row or a channel that is switched off, the
// rows here are invented and say so. Names, numbers, e-mails and the WiFi password are always invented.
// NOT CONFIRMED against a real controller's read: the number of schedules, holidays, user schedules and
// black-list rows (16 each).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const F = (n) => Array(n).fill(false);
const ROWS = 16;
// Output numbers as the app keys them: 5 terminals, 8 iO-LORA outputs (even positions), 9 of iO-8 / AP-IO4R.
const OUTS = [1, 2, 3, 4, 5, 7, 9, 11, 13, 15, 17, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29];
const outputs = (...on) => Object.fromEntries(OUTS.map((n) => [`out${n}`, on.includes(n)]));
const dial = (...on) => ({ out3: on.includes(3), out4: on.includes(4), out5: on.includes(5) });

// --- System options (TrikdisConfig "System Options" window)
const systemOptions = {
  // timeServer 2 GSM modem; charset 1 Baltic; modemReboot 0 disabled.
  systemGeneral: { timeServer: 2, objectNumber: 0x0000, objectName: 'GV17', smsTimeSyncEnabled: 0, ownSimNumber: '', adminCode: '123456',
    charset: 1, hangUpAfter: 0, modemReboot: 0, modemRebootTime: { hours: 2, minutes: 30 }, modemRebootPeriod: 0 },
  periodicTest: { toCloud: true, enableTestAt: true, enableTest: false, hours: 24, testMinutes: 35, testHours: 13, smsText: 'Periodical test' },
  sim: { pin: 1234, apn: 'internet', user: '', pass: '', autoApn: true, preferredOperator: 0 },
  wifi: { dhcp: true, ssid: '', pass: '', ip: '0.0.0.0', mask: '0.0.0.0', gateway: '0.0.0.0' }, // WP17 only
  timeZone: { enable: true, timeZone: 14, timeZoneMinutes: 0, summerTime: true }, // stored as hours + 12: +2
  smsAcks: { ackOk: 'Command done', ackPass: 'Wrong password', ackData: 'Wrong data', ackError: 'Wrong command',
    greetingText: 'You have been added to gate controller', enableGreeting: true },
};

// --- IN/OUT. Terminals 0-4 are 1 IN, 2 IN, 3 I/O, 4 I/O, 5 OUT; the rest belong to expanders and show only
// when the module is configured. function 0 output, 1 input, 2 disabled; type for inputs 0 NO, 1 NC, 2 EOL,
// for outputs 0 pulse, 1 level.
const terminal = (queueNo, o = {}) => ({ queueNo, name: `Output${queueNo + 1}`, function: 2, enabledCMS: true, doNotSendRestoreEvent: false,
  type: 0, inputAssociation: 0, pulseTime: 3, inactiveTime: 0, delayTime: 400, assignedSchedules: F(ROWS), cidCode: 0x130,
  eventText: '', restoreText: '', confirmInput: 0, controlByInput: 0, ...o });
const inOutSettings = Array.from({ length: 29 }, (_, q) => terminal(q));
inOutSettings[0] = terminal(0, { name: 'Input1_1', function: 1, pulseTime: 0, eventText: 'IN1 event', restoreText: 'IN1 restore' });
inOutSettings[1] = terminal(1, { name: 'Input2', pulseTime: 0, eventText: 'IN2 event', restoreText: 'IN2 restore' });
inOutSettings[2] = terminal(2, { delayTime: 200, eventText: 'I/O 3 ON', restoreText: 'I/O 3 OFF' });
inOutSettings[3] = terminal(3, { eventText: 'I/O 4 ON', restoreText: 'I/O 4 OFF' });
inOutSettings[4] = terminal(4, { name: 'PGM5_5', function: 0, pulseTime: 5, cidCode: 0x780, eventText: 'Relay ON', restoreText: 'Relay OFF' });

// Scheduler: row 1 as in TrikdisConfig (Level, holiday mode "Only holidays", 09:25-09:28, no days, not
// enabled); the others are factory rows. type 0 pulse, 1 level; holidayType 0 disabled, 1 ignore on holidays,
// 2 additional when holidays, 3 only holidays; days Monday first.
const schedule = (queueNo, o = {}) => ({ queueNo, name: `Schedule ${queueNo + 1}`, enable: false, startHour: 0, startMinute: 0, stopHour: 0, stopMinute: 0,
  startDays: F(7), stopDays: F(7), type: 1, holidayType: 0, useHolidays: false, lock: false, manualStart: false, ...o });
const scheduler = Array.from({ length: ROWS }, (_, q) => schedule(q));
scheduler[0] = schedule(0, { holidayType: 3, startHour: 9, startMinute: 25, stopHour: 9, stopMinute: 28 });

// Holidays: row 1 enabled, 12.06.2025-13.06.2025; one shared time, 09:30-09:33.
const FACTORY = () => ({ year: 2023, month: 4, day: 1 });
const holiday = (queueNo, o = {}) => ({ queueNo, enabled: false, start: FACTORY(), stop: FACTORY(), annual: false, ...o });
const holidays = { list: Array.from({ length: ROWS }, (_, q) => holiday(q)), startHour: 9, startMinute: 30, stopHour: 9, stopMinute: 33 };
holidays.list[0] = holiday(0, { enabled: true, start: { year: 2025, month: 6, day: 12 }, stop: { year: 2025, month: 6, day: 13 } });

const inOutOptions = {
  inOut: {
    inOutSettings,
    tagReader: { wiegandMode: 0, entryExit: false, io3asExit: false, lowVolts: false, filter: false }, // 0 disabled, 1 dual, 2 single
    workFeature: { enabled: false, autoEnd: 2, endTime: { hours: 16, minutes: 22 } },                   // 2 at specific time
  },
  scheduler, holidays,
};

// --- Modules. TrikdisConfig shows eight empty rows and, on its Parameters tab, the settings of a W485; here the
// first row is that W485 (0x1D). Serial number, module firmware and WiFi password invented.
const modules = {
  modules: Array.from({ length: 8 }, (_, i) => ({ type: 0, sn: '000000', fw: '', name: `Expander ID${i + 1}` })),
  network: { dhcp: true, ip: '0.0.0.0', mask: '0.0.0.0', gateway: '0.0.0.0', ssid: 'TRIKDIS', pass: 'samplewifi' },
  sim: { noSimDisable: false, dial: true, disableMobile: false },
};
modules.modules[0] = { type: 0x1d, sn: '000123', fw: '1.00', name: 'Expander ID1' };

// --- IP Reporting. TrikdisConfig shows both channels disabled; here they go to a receiver, to show their
// settings. Settings as in TrikdisConfig. Cloud is on: the app reads the controller through it (TrikdisConfig
// shows it unticked, read over USB). type 0 off, 1 TCP/IP, 2 UDP/IP, 3 SMS.
const reporting = {
  primary: { type: 1, host: 'receiver.example.com', port: 55555, phone: '', key: '123456' },
  backup: { type: 1, host: 'backup.example.com', port: 55555, phone: '', key: '123456', phone2: '+447700900199' },
  general: { primaryAfter: 5, ipPingEnabled: true, smsPingEnabled: true, ipPing: 60, smsPing: 10, backupAfter: 3, dns1: '8.8.8.8', dns2: '1.1.1.1' },
  cloud: { enabled: true, parallel: false, code: '123456' },
};

// --- Users. Administrator 1A has the settings of the TrikdisConfig picture (SMS notification for IN1 and OUT5)
// and an invented person; "Unauthorised access" is user No. 10. Users 11 and up are read separately
// (GET /config/users/read, `simpleUsers` below), so `simple` is left out.
const admin = (queueNo, o = {}) => ({ queueNo, smsNotifications: { ack: false, test: false, forward: false, greet: false,
  ...Object.fromEntries(Array.from({ length: 29 }, (_, i) => [`io${i + 1}`, false])), ...(o.sms ?? {}) },
  canControl: outputs(), code: '', name: '', phone: '', email: '', automaticDial: dial(), ...(o.user ?? {}) });
// Seconds since 2016-03-01 00:00. The app adds them to that date in the browser's time zone (Europe/Vilnius in
// lib/app.mjs), so a date in summer time is an hour short here to show 00:00, as TrikdisConfig shows it.
const since2016 = (y, m, d) => (Date.UTC(y, m - 1, d) - Date.UTC(2016, 2, 1)) / 1000 - 3600;
const access = { enabled: true, validFromEnabled: false, validToEnabled: false, counterEnabled: false, schedule: 0, counter: 0, currentCounter: 0,
  validFrom: since2016(2025, 10, 13), validUntil: since2016(2025, 10, 14), schedules: [] };
const userSchedule = (queueNo) => ({ queueNo, name: `Schedule ${queueNo + 1}`, enabled: false, startHour: 0, startMinute: 0, stopHour: 0, stopMinute: 0, startDays: F(7), stopDays: F(7) });
const users = {
  users: {
    admins: Array.from({ length: 7 }, (_, q) => admin(q)),
    unauthorized: { queueNo: 10, ...access, enabled: false, canControl: outputs(5), automaticDial: dial() },
  },
  scheduler: Array.from({ length: ROWS }, (_, q) => userSchedule(q)),
  blackList: Array.from({ length: ROWS }, (_, q) => ({ queueNo: q, name: '' })),
};
users.users.admins[0] = admin(0, { sms: { io1: true, io5: true }, user: { name: 'John Smith', email: 'john.smith@example.com', phone: '+447700900123' } });
users.blackList[0].name = '+447700900190'; // the TrikdisConfig list is empty; one invented entry shows what goes in it

const simple = (queueNo, o = {}) => ({ queueNo, ...access, greet: false, phone: '', email: '', code: '', name: '', canControl: outputs(5), automaticDial: dial(), presentInDevice: true, modified: false, ...o });
export const simpleUsers = [
  simple(11, { name: 'Emma Brown', email: 'emma.brown@example.com', phone: '+447700900124' }),
  simple(12, { name: 'Peter Green', email: 'peter.green@example.com', phone: '0014320999', code: '1234' }), // an RFID card number
];

// --- System events: names are the app's label keys (config_gv17.sections.events.*), order and CID codes
// as in the TrikdisConfig screenshot, all three boxes ticked.
const EVENTS = [['ipcomRegistration', '700'], ['test', '602'], ['outputOnOff', '780'], ['configurationChanged', '306'], ['rs485BusFault', '333'],
  ['exitButton', '779'], ['accessDenied', '421'], ['workingStartEnd', '786'], ['automaticWorkEnd', '787'], ['testWhenWorkStatus', '601']];
const events = EVENTS.map(([name, cid]) => ({ special: false, name, enabled: true, area: 0, cid, cms: true, protegus: true, hasRestore: false }));

export const data = { systemOptions, inOutOptions, modules, reporting, users, events, f: '' };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  fs.writeFileSync(path.join(dir, 'gv17.json'), JSON.stringify({ _comment: 'Generated by gv17.build.mjs; edit that file, not this one.', ...data, _simpleUsers: simpleUsers }) + '\n');
  console.log('wrote gv17.json');
}
