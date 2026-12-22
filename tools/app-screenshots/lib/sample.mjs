// Invented sample data. Nothing here belongs to a real account, company, customer or device.
// Identifiers are deliberately recognisable as samples (IMEI 123456789012345, ids 9001xx).

export const SAMPLE = {
  userId: 900001,
  systemId: 900101,
  imei: '123456789012345',
  mpass: '123456',
  adminCode: '123456',
  installerCode: '654321',
};

// Hardware models, each with the configurator that serves it, its sample configuration and its
// screen list. Firmware and hardware revision change which fields the app shows (e.g. account
// number per CMS channel from fw 1.31, Bands/Generation from fw 1.17 on revision M15), so they must
// match a current real device. `firmwareConfirmed` / `revisionConfirmed` say which values are known;
// the others are PLACEHOLDERS, the run says so and the manifest records it. Override per run with
// --fw and --revision (an override counts as confirmed).
// GET 1.35: released 2026-06-05 as GET_x1x0_0135 and GET_x1x1_0135 (two hardware variants);
// Andrius chose 1.35 with both variants on 2026-10-02.
const G16 = { configurator: 'g16', fixture: 'g16-family.json' };
export const MODELS = {
  'GET':   { ...G16, hwId: '4E', deviceId: 0x4e, hwType: 'GET',  name: 'GET',  firmware: '1.35', revision: 'x1x1', bt: '0103', firmwareConfirmed: true, revisionConfirmed: true },
  'GT':    { ...G16, hwId: '53', deviceId: 0x53, hwType: 'GT',   name: 'GT',   firmware: '1.30', revision: null, bt: '0103', comType: 1 },
  'GT+':   { ...G16, hwId: '52', deviceId: 0x52, hwType: 'GT+',  name: 'GT+',  firmware: '1.30', revision: null, bt: '0103', comType: 1 },
  'G16':   { ...G16, hwId: '42', deviceId: 0x42, hwType: 'G16',  name: 'G16',  firmware: '1.12', revision: null, bt: '0103', comType: 1 },
  // G16T and E16T have one output (OUT); the others have 2-3 I/O terminals, two of them outputs in the sample.
  'G16T':  { ...G16, hwId: '45', deviceId: 0x45, hwType: 'G16T', name: 'G16T', firmware: '1.12', revision: null, bt: '0103', comType: 1, outputs: 1 },
  'E16':   { ...G16, hwId: '3A', deviceId: 0x3a, hwType: 'E16',  name: 'E16',  firmware: '1.12', revision: null, bt: '0103', comType: 2, uid: '001A2B3C4D5E' },
  'E16T':  { ...G16, hwId: '3C', deviceId: 0x3c, hwType: 'E16T', name: 'E16T', firmware: '1.12', revision: null, bt: '0103', comType: 2, uid: '001A2B3C4D5E', outputs: 1 },
  // SP5 firmware 1.00: every SP5 on the beta server reports it (7 test systems, read 2026-10-12).
  // Revision 1E7LWB.0 and bootloader 1.00 from a real test panel's config/info (2026-10-19), which
  // reports its version as "SP5_1E7LWB.0_1.00": the firmware part is dotted, not x100.
  // VideoHub: every VideoHub on the beta server reports fw_version 1.04 (two systems, read 2026-11-27),
  // and 1.04 is the version installers are told to use. How it names itself in config/info is not known:
  // the app takes the firmware from the last "_" part (x100 or dotted) and shows the rest as the name, so
  // "VideoHub_0104" shows "VideoHub" and 1.04 without inventing a revision. Capability list and
  // direct control as the real systems report them (supported_commands contains 29: camera detection).
  'VH':    { configurator: 'vh', fixture: 'vh.json', hwId: '5D', deviceId: 0x5d, hwType: 'VH', name: 'VideoHub', firmware: '1.04', revision: null, bt: '0104', firmwareConfirmed: true, comType: 2,
             systemFwVersion: '1.04', supportedCommands: '.1.2.9.18.1F.24.29.2B.2C.2D.2E.2F.30.' },
  'SP5':   { configurator: 'sp5', fixture: 'sp5.json', hwId: '5A', deviceId: 0x5a, hwType: 'SP5', name: 'SP5', firmware: '1.00', revision: '1E7LWB.0', bt: '1.00', fwFormat: 'dotted', firmwareConfirmed: true, revisionConfirmed: true },
  // FLEXi SP3: the panel in the manual's TrikdisConfig screenshots reports SP3_1E74, firmware 1.23,
  // bootloader 1.02 (revision ends in 4: RF-LORA and RF-S8 receivers, up to 64 zones). Whether 1.23 is
  // the current release is not confirmed.
  'SP3':   { configurator: 'sp3', fixture: 'sp3.json', hwId: '3B', deviceId: 0x3b, hwType: 'SP3', name: 'SP3', firmware: '1.23', revision: '1E74', bt: '1.02', fwFormat: 'dotted', comType: 1, revisionConfirmed: true },
};

// How the device connects, which the dashboard draws next to "Online": 1 = cellular (signal bars),
// 2 = Ethernet (port icon). Models without `comType` use 2.
// The Unique ID a person types when adding the device: the IMEI, or the MAC address on Ethernet-only
// models (their manuals say so). Models without `uid` use the sample IMEI.
export function sampleUid(model) { return MODELS[model].uid ?? SAMPLE.imei; }

export function setFirmware(model, { firmware, revision }) {
  if (firmware) MODELS[model].firmware = firmware;
  if (revision) MODELS[model].revision = revision;
}

export function sampleFirmware(model) {
  const m = MODELS[model];
  return { firmware: m.firmware, revision: m.revision };
}

// How the device reports itself in config/info: "<name>[_<revision>]_<fw>", the firmware either x100
// ("0112" -> 1.12, g16 family) or dotted ("1.00", SP5). The app shows the version without its last part
// as the device name and takes the revision from the second part.
export function sampleVersion(model) { return deviceVersion(MODELS[model]); }

function deviceVersion(m) {
  const fw = m.fwFormat === 'dotted' ? m.firmware : String(Math.round(parseFloat(m.firmware) * 100)).padStart(4, '0');
  return m.revision ? `${m.name}_${m.revision}_${fw}` : `${m.name}_${fw}`;
}

const PERMISSION_AREAS = [
  'company_settings', 'ipcom_settings', 'reactions', 'roles', 'systems', 'events', 'tags', 'users',
  'support_tickets', 'global_settings', 'panic_settings', 'regions', 'impersonation', 'transfer_company',
  'transfer_device', 'sys_advanced_settings', 'sys_information', 'sys_areas', 'sys_zones', 'sys_outputs',
  'sys_sensors', 'sys_thermostats', 'sys_users', 'sys_receiver', 'sys_synchronisation', 'sys_transfer',
  'sys_device_transfer', 'sys_reset_sensors', 'sys_assistance', 'sys_personal_permissions',
  'sys_transfer_to_company', 'sys_notifications', 'sys_cameras', 'sys_events', 'system',
  'dev_setup_templates', 'unassigned_devices', 'pending_systems', 'company_payments', 'system_notes',
  'monitoring_stations',
];

// An installer: full rights on the systems they work on, nothing company-wide.
const INSTALLER_GRANTS = new Set([
  'systems', 'events', 'unassigned_devices', 'dev_setup_templates', 'system_notes',
  ...PERMISSION_AREAS.filter((a) => a.startsWith('sys_')), 'system',
]);
const NO_GRANT = new Set(['sys_transfer_to_company', 'sys_device_transfer', 'sys_assistance']);

function permissionGrid() {
  const grid = {};
  for (const a of PERMISSION_AREAS) {
    const on = INSTALLER_GRANTS.has(a) && !NO_GRANT.has(a);
    grid[a] = { view: on, create: on, edit: on, delete: on, execute: on };
  }
  // Without a setup-template right the add-system wizard takes the ordinary path (Add new system ->
  // areas -> dashboard) instead of the device-setup template flow.
  grid.dev_setup_templates.execute = false;
  return grid;
}

// A system user's own permissions (personal_permissions): full rights on the listed areas, none elsewhere.
// A walk gives them as `grants` on a protegus_users entry; the mock turns them into this grid.
// `grants` is a list of areas (every action on) or { area: [actions] } for exact rights.
export function grantGrid(grants) {
  const ALL = ['view', 'create', 'edit', 'delete', 'execute'];
  const acts = Array.isArray(grants) ? Object.fromEntries(grants.map((a) => [a, ALL])) : grants;
  const grid = {};
  for (const a of PERMISSION_AREAS) grid[a] = Object.fromEntries(ALL.map((x) => [x, (acts[a] ?? []).includes(x)]));
  return grid;
}

export function installerRule() {
  return {
    id: 3, name: 'Installer', description: '', role: 3, company_id: 0, parent_id: null,
    default: true, companyName: null, tags: [], permissions: permissionGrid(),
  };
}

// An ordinary user (General user, the server's built-in rule 4): nothing account-wide but adding a system.
// What they may do in a system comes from their entry in it (protegus_users: master, grants).
export function generalUserRule() {
  const permissions = grantGrid({ system: ['create'] });
  return {
    id: 4, name: 'General user', description: '', role: 4, company_id: 0, parent_id: null,
    default: true, companyName: null, tags: [], permissions,
  };
}

export function sampleSystem(modelName) {
  const m = MODELS[modelName];
  return {
    id: SAMPLE.systemId,
    name: 'Sample system',
    hwType: m.hwType,
    supported_commands: m.supportedCommands ?? '',
    supported_wireless: '',
    address: 'Sample street 1',
    amIMaster: false,
    online: true,
    canEditUsers: true,
    imei: SAMPLE.imei,
    mpass: SAMPLE.mpass,
    timeZone: 'Europe/Vilnius',
    pgms: [],
    events: { events: [] },
    direct: 0,
    areas: [],
    noSleepStay: false,
    hasRealSensors: false,
    centralPanel: 0,
    coordinates: '',
    theme: { background_start: '#0070A7', background_end: '#00A2E8', full_background: '' },
    notifications: null,
    sensors: [],
    signalLevel: 8,
    zones: [],
    canBypassZone: false,
    canUnbypassZone: false,
    protegus_users: [],
    device_users: [],
    maxDeviceUsers: 0,
    eventConfiguration: '[]',
    cameras: [],
    thermostats: [],
    installer_id: SAMPLE.userId,
    installerEmail: 'installer@example.com',
    installerName: 'Sample Installer',
    company_id: 0,
    logo: null,
    logo_url: null,
    supportsFireReset: false,
    amIWorking: true,
    device_id: m.deviceId,
    privacyOfOwners: [],
    owners: [],
    created_at: 1767225600,
    related_permissions: [],
    tags: [],
    // No installerAccess: the server leaves it out unless an assisting installer has a grant, and the
    // beta reads .transferred whenever it is not undefined (null throws).
    showSosButton: false,
    status: {
      id: 1, system_id: SAMPLE.systemId, system_status: 'online', subscription_status: '', signal_level: 8,
      cellular: null, operator: null, lte_band: null, frequency: null, registration_id: null, person: null,
      activated_at: 1767225600, com_type: m.comType ?? 2, discovering_cameras: false, cam_discovery_started_at: null,
    },
    stabilityScore: 0,
    stabilityScoreDate: null,
    stabilityScoreTier: 'unavailable',
    showStabilityScore: false,
    canUpgradeFirmware: false,
    fw_version: m.systemFwVersion ?? deviceVersion(m),
    sos_type: 0,
    troubles: [],
    devices: [],
    orders: [],
    features: [],
    canUsePayments: false,
    subscriptionEnforcementEnabled: false,
    parent_system_id: null,
    rereads: [],
    config_read: 1,
  };
}

// The panel code a GET reports for a Paradox SP4000-SP7000 (the app's panel list). Not DSC (0x10-0x1F),
// so the third arming button reads "Sleep", not "Away".
export const PARADOX_SP = 0x21;

// What a user arms from the app: a communicator wired to a panel it controls directly (Arm, Disarm, Sleep,
// Stay, area PIN codes, zone bypass), two areas and six zones. Area status is the app's AreaState:
// 2 armed, 7 disarmed and ready to arm. `showKeypad: true` means no PIN is remembered for the area.
export function sampleAreaSystem(modelName) {
  const s = sampleSystem(modelName);
  const area = (id, queueNo, name, status) => ({
    id, system_id: s.id, name, queue_no: queueNo, status, status_time: null, alarm_in_memory: false, last_person_name: '',
    alarm_time: null, alarm_type: 0, monas_id: null, autoarm_with_area_id: null, disarm_when_autoarmed: false,
    showKeypad: true, canBypass: true, zones: [],
  });
  const zone = (id, queueNo, name, areaId) => ({ id, queue_no: queueNo, name, native: true, visible: true, area_id: areaId, icon_id: 0 });
  // Garage's events today, in the documented shape and wording (GET /v3/api/events); reactions 5 arm, 6 disarm.
  const event = (id, title, reaction, hh, mm) => ({
    id, title, subTitle: 'Garage', time: todayAt(hh, mm, s.timeZone), area: 900202, reaction, area_event: true, system_id: s.id,
    event_id: 0, zone_id: 0, qualifier: 'E', type: '401', area_info: '2', pgm_info: null, user_id: null, user_name: 'Sample user',
    tags: [], latitude: null, longitude: null, alarm_type: 0, related_event_id: null, parent_system_id: null, verification_url: null,
  });
  return {
    ...s, direct: 1, centralPanel: PARADOX_SP, supported_commands: '.3.9.', canBypassZone: true, canUnbypassZone: true,
    events: { events: [event(900502, 'Area disarmed', 6, 17, 18), event(900501, 'Area armed', 5, 7, 42)] },
    areas: [area(900201, 1, 'Home', 2), area(900202, 2, 'Garage', 7)],
    zones: [
      zone(900401, 1, 'Front door', 900201), zone(900402, 2, 'Hall motion', 900201),
      zone(900403, 3, 'Garage door', 900202), zone(900404, 4, 'Back door', 900202),
      zone(900405, 5, 'Garage window', 900202), zone(900406, 6, 'Garage motion', 900202),
    ],
  };
}

// A walk's event in short form ({ id, title, subTitle, reaction, area, at: [daysAgo, 'hh:mm'], ... }), filled out to
// the documented shape of GET /v3/api/events and timed at that hour of the system's day, so the list's day titles
// (Today, Yesterday) hold whenever the walk runs.
export function fullEvent(sys, { at = [0, '12:00'], ...e }) {
  const [hh, mm] = at[1].split(':').map(Number);
  return {
    event_id: 0, zone_id: 0, qualifier: 'E', type: '', area_info: '', pgm_info: null, user_id: null, user_name: '',
    tags: [], latitude: null, longitude: null, alarm_type: 0, related_event_id: null, parent_system_id: null,
    verification_url: null, area: 0, subTitle: '', system_id: sys.id, ...e,
    area_event: (e.area ?? 0) > 0, time: todayAt(hh, mm, sys.timeZone) - at[0] * 86400,
  };
}

// Unix time of hh:mm today in a time zone. Events at fixed times of today keep the app's day title
// ("Today") and the times the same whatever day the capture runs.
function todayAt(hh, mm, timeZone) {
  const now = new Date();
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone }).format(now).split('-').map(Number);
  const asUtc = Date.UTC(y, m - 1, d, hh, mm);
  const offset = new Intl.DateTimeFormat('en', { timeZone, timeZoneName: 'longOffset' }).formatToParts(new Date(asUtc))
    .find((p) => p.type === 'timeZoneName').value.match(/([+-])(\d\d):(\d\d)/);
  const minutes = offset ? (offset[1] === '-' ? -1 : 1) * (Number(offset[2]) * 60 + Number(offset[3])) : 0;
  return Math.floor((asUtc - minutes * 60000) / 1000);
}

export function sampleMe({ regions, modelName, withSystem, system = null }) {
  const me = {
    success: true,
    id: SAMPLE.userId,
    name: 'Sample Installer',
    email: 'installer@example.com',
    phone: '',
    token: null, // filled by the mock with the fake token
    socket_token: 'screenshot-mode',
    socket_port: 0,
    date_format: 0,
    time_format: '0',
    language: 'en',
    is_social_account: false,
    isPasswordSet: true,
    twoFactorEnabled: false,
    active: 1,
    country: 'LT',
    eula_accepted: true,
    appVersion: { major: 0, minor: 0, build: 0, date: '' },
    homeConfigurations: [],
    ownedCompanies: [],
    belongsToCompany: null,
    logo: null,
    logo_url: null,
    settings: { textual: [], togglable: [] },
    company_id: 0,
    access_permission_id: 3,
    permission_rules: [],
    page_limit: { permissions: 50, companies: 50, events: 50, systems: 50, users: 50, tags: 50, video: 50 },
    user_tags: [],
    tags: [],
    monas_installation: false,
    stripeCustomers: [],
    permissions: installerRule(),
    limits: { default_system_count: true, system_count: 0, default_camera_count: true, camera_count: 0 },
    notifications: [],
    historySystems: [],
    regions,
  };
  if (withSystem) {
    me.lastSystem = system ?? sampleSystem(modelName);
    me.lastSystemStatus = false;
    me.relatedSystems = [];
  }
  return me;
}

// Row in the installer's systems list (GET /systems-with-devices).
export function sampleListRow(modelName) {
  const m = MODELS[modelName];
  return {
    id: SAMPLE.systemId, imei: SAMPLE.imei, name: 'Sample system', last_ip_com: 1,
    created_at: '2026-01-01 00:00:00', object_id: '561234', installer_id: SAMPLE.userId,
    installerName: 'Sample Installer', supported_commands: '', company_id: 0, hw_type: m.hwType,
    device_id: m.deviceId, address: 'Sample street 1', companyName: null,
    installerEmail: 'installer@example.com', owner: '', connectionStatus: 'online',
    system_id: SAMPLE.systemId, enable_direct_control: 0, ns: 0, tags: [], areas: [],
    assistedById: null, assistedByEmail: null, registration_id: null, hasNotes: null,
    system_status: null, record_type: 'system',
  };
}

export function sampleConfigInfo(modelName) {
  const m = MODELS[modelName];
  return {
    success: true,
    data: {
      zones: 0, outputs: 0, version: deviceVersion(m), hwId: m.hwId, fireReset: false,
      supports_custom_outputs: false, supported_commands: '', ns: false, central_panel: 0,
      uid: SAMPLE.imei, sn: '000123', bt: m.bt, dr: '', areas: 0, supported_wireless: null,
      ipcom: 1, objectId: 'sample', signalLevel: 80, isInForeignRegion: false, foreignRegion: '',
    },
    foreignSystem: null,
    ownRegion: null,
    srv: 1,
    systemName: 'Sample system',
  };
}

// --- The add-new-system wizard (GET-family device that is online but not directly controlled) ---

export const NEW_SYSTEM_ID = 900102;

// get-system-info-new: what the device says about itself. `areas: 0` (a number) plus no areas in
// the status below sends the app down the "not controlled remotely" path; `supported_commands`
// must contain 3 (outputs) and not 11/18/22.
export function wizardDeviceInfo(modelName) {
  const m = MODELS[modelName];
  return {
    success: true,
    data: {
      zones: 0, outputs: m.outputs ?? 2, version: deviceVersion(m), hwId: m.hwId, fireReset: false, supports_custom_outputs: false,
      supported_commands: '3', ns: false, central_panel: 0, uid: sampleUid(modelName), sn: '000123', bt: m.bt, dr: '', areas: 0,
      supported_wireless: null, ipcom: 1, objectId: 'sample', signalLevel: 80, isInForeignRegion: false, foreignRegion: '',
    },
    foreignSystem: null, ownRegion: null, srv: 1, systemName: null,
  };
}

export const WIZARD_DEVICE_STATUS = {
  success: true,
  data: { newType: true, areas: {}, zones: {}, pgms: { 1: { enabled: true, on: false }, 2: { enabled: true, on: false } }, sensors: {}, signal: '-110 - -54 dBm', troubles: null, error: '' },
};

// get-system-status-new during the wizard: no areas, and one enabled output per output the model has.
export function wizardDeviceStatus(modelName) {
  const n = MODELS[modelName].outputs ?? 2;
  const pgms = Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, { enabled: true, on: false }]));
  return { success: true, data: { ...WIZARD_DEVICE_STATUS.data, pgms } };
}

const pgm = (id, queueNo, name) => ({
  id, queue_no: queueNo, name, enabled: 1, on: 0, pgm_as_area_ck: 0, area_to_arm: 0, type: 'level', pulse_time_in_seconds: 3,
  pulse_start_time: null, icon_number: 0, hw_assigned: false, io_type: 0, io_ability: '', schedule_no: 0, cycles_total: 0,
  cycles_period: 0, cycles_remaining: null, cycles_reset_timestamp: null, bypass_inputs: [], last_event: null,
});

// The system create-system answers with, built from what the wizard sent.
export function wizardCreatedSystem(modelName, body) {
  const base = sampleSystem(modelName);
  const sys = {
    ...base,
    id: NEW_SYSTEM_ID, name: body?.systemName || modelName, timeZone: body?.systemTimeZone || base.timeZone,
    imei: sampleUid(modelName), online: true, direct: 0, supported_commands: body?.deviceInfo?.supported_commands || '.3.',
    areas: [], zones: [], orders: [], rereads: [], protegus_users: [], config_read: 1,
    // An hour ago: within 80 s of creation the dashboard adds a "may take up to 1 minute" notice.
    created_at: Math.floor(Date.now() / 1000) - 3600,
    status: { ...base.status, id: 2, system_id: NEW_SYSTEM_ID },
    pgms: [pgm(900301, 1, 'PGM1'), pgm(900302, 2, 'PGM2')].slice(0, MODELS[modelName].outputs ?? 2),
  };
  delete sys.assistedById;
  return sys;
}

// --- VideoHub ---------------------------------------------------------------------------------

// Camera pictures: served by the guard from fixtures/media/ (MEDIA_HOST in lib/guard.mjs).
export const media = (file) => `https://media.example.com/videohub/${file}`;

// The VideoHub's cameras as the platform stores them (GET /system -> cameras, TCamera in models/camera.ts),
// matching the device's own list in fixtures/config/vh.json. related_id is the camera's number in the
// hub; a camera with one is shown live over WebRTC.
export function vhCameras(cfg) {
  return cfg.camera.cameras.map((c, i) => ({
    id: 900601 + i, name: c.name, protocol: 'rtsp', host: c.address, port: String(c.port), user: c.username, pass: c.password,
    path: c.stream_path, fullUrl: `rtsp://${c.username}:${c.password}@${c.address}:${c.port}${c.stream_path}`,
    system_id: SAMPLE.systemId, assigned_pgms: [], assignedPgms: [], assigned_zones: [], assignedZones: [], related_id: c.id,
    fps: c.fps, resolution: c.resolution, live_resolution: c.live_resolution, lpr_enabled: c.lpr_enabled, button_style: 1, button_snapshot: 0,
    detection_mode: c.detection_mode, detection_objects: c.detection_objects, improve_contrast: c.improve_contrast,
    motion_sensitivity: c.motion_sensitivity, min_object_size: c.min_object_size, motion_masks: c.motion_masks,
    merge_detections: c.merge_detections, detection_zones: c.detection_zones, detection_path: c.detection_path,
    last_snapshot: media(c.name === 'Backyard' ? 'backyard-person-crop.jpg' : 'street-car-crop.jpg'),
  }));
}

// A VideoHub system: one area, the cameras, direct control (as the real ones report).
export function vhSystem(modelName, cfg) {
  const s = sampleSystem(modelName);
  return {
    ...s, direct: 1, cameras: vhCameras(cfg),
    areas: [{ id: 900201, system_id: s.id, name: 'Video', queue_no: 1, status: 7, status_time: null, alarm_in_memory: false, last_person_name: '',
      alarm_time: null, alarm_type: 0, monas_id: null, autoarm_with_area_id: null, disarm_when_autoarmed: false, showKeypad: false, canBypass: false, zones: [] }],
  };
}

// Detections, newest first, in the shape of GET /visual-events (VisualEventItem, src/api/v3/event.ts).
// Times are fixed hours of the capture day. hires_status 2 = the video is available.
export function vhVisualEvents({ companyId = 0, companyName = null } = {}) {
  const at = (hh, mm) => todayAt(hh, mm, 'Europe/Vilnius');
  const ev = (id, camera, cameraId, time, crop, full, preview, video, reviewed = null) => ({
    id, system_id: SAMPLE.systemId, camera_name: camera, camera_id: cameraId, event_time: time, related_event_id: `${time}.000000-sample${id}`,
    cropped_snapshot: media(crop), full_snapshot: media(full), preview_lowres: preview ? media(preview) : null, preview_hires: video ? media(video) : null,
    hires_status: video ? 2 : 0, system_name: 'Sample system', company_id: companyId, company_name: companyName,
    reviewed_by: reviewed ? 'Sample Operator' : null, reviewed_at: reviewed, has_event_notes: false,
  });
  return [
    ev(900703, 'Backyard', 900601, at(7, 59), 'backyard-car-crop.jpg', 'backyard-car-full.jpg', 'backyard-car-preview.gif', 'backyard-car.mp4'),
    ev(900702, 'Backyard', 900601, at(7, 58), 'backyard-person-crop.jpg', 'backyard-person-full.jpg', 'backyard-person-preview.gif', 'backyard-person.mp4'),
    ev(900701, 'Street', 900602, at(7, 51), 'street-car-crop.jpg', 'street-car-full.jpg', 'street-car-preview.gif', 'street-car.mp4'),
  ];
}
