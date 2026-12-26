# V-CAR

Independent Android vehicle-display launcher, designed for low-distraction use.

## Product direction

An original, English-first V-CAR interface inspired by the simplicity of in-car dashboards. V-CAR is not affiliated with Apple CarPlay or Android Auto and does not replace OEM safety-critical controls. The first target is a conventional Android head unit, subject to hardware and OS compatibility.

## Feature backlog

| ID | Feature | Initial scope | Status |
| --- | --- | --- | --- |
| VC-001 | Home launcher | Map-first dashboard with a prominent navigation surface, large quick-action tiles alongside and minimal steps | Proposed |
| VC-002 | Navigation | Map, location, destination and compatible navigation app access | Proposed |
| VC-003 | Media | Now playing, playback controls and compatible media app access | Proposed |
| VC-004 | Voice | Hands-free commands; Persian voice input desired, English UI | Proposed |
| VC-005 | Driving feedback | Optional restrained motion-responsive gauge and audio cues for acceleration, braking and cornering; reliable sensor and permissions required | Proposed |
| VC-006 | Nearby Music | Opt-in discovery of nearby V-CAR users who share now-playing metadata; request/join authorized playback and notify the host | Proposed |
| VC-007 | Vehicle Telemetry | Read-only RPM, torque, fuel level and consumption, estimated remaining range, engine efficiency and temperatures where supported | Proposed |
| VC-008 | Power Reserve | Modern minimal gauge of available engine power margin, where reliable measured/model data are available | Proposed |
| VC-009 | Gauge Studio | Select, reorder and switch between original gauge layouts; configurable presets | Proposed |
| VC-010 | Adaptive Lighting Research | Future vehicle-detection and glare-reduction concept inspired by Audi Matrix LED/Adaptive Driving Beam, including bends, slopes and vehicles of different heights | Research only |
| VC-011 | Cooperative Vehicle Context | Optional nearby exchange of coarse vehicle type and manufacturer-specified dimensions for non-safety research; no reliance for real headlamp control | Research only |
| VC-012 | Vehicle Profile | First-run make, model, model year, variant, body style and manufacturer dimensions/engine specifications | Proposed |

## UI decisions

- **Map-first home:** the map is the main surface of the default dashboard. Other modules are compact secondary controls, not equal-priority home tiles.
- **Interaction priority:** map first, then voice commands as the primary secondary control; music comes second. Voice should be available with one simple action. Media controls stay compact and subordinate.

## Nearby Music (VC-006)

- A driver can independently enable or disable discovery and music sharing. Off by default. Display only consenting nearby V-CAR sessions, with approximate proximity and an optional chosen nickname; never reveal plates, exact live routes, identity or precise location by default.
- Share track title, artist, playlist title and the authorized service track/playlist reference while sharing is active. Discovery scopes may include nearby, city and province (approximate/opt-in) when few local users exist. Allow selected playlists to be shared even if not currently playing, and optional notification when a first listener opens the shared playlist. Support compatible installed music apps such as Spotify and SoundCloud through authorized APIs and Android launch mechanisms only. The listener may choose to join or open the same track using their own authorized music-service playback; no copying, rebroadcasting or transferring protected audio. Real-time synchronization is an optional later capability only if the service permits it.
- The host sees a low-distraction listener notification/count, with the ability to stop sharing or remove listeners. Respect revocation immediately. No unsolicited messages, persistent location history, or lookup of an individual vehicle.
- Requests, setup, profile browsing and detailed discovery controls are parked-only; voice-first and discreet status during driving. Use short-lived session identifiers and minimal retained metadata. Provider integration, privacy permissions, safety, and network availability must be validated before implementation.

## Vehicle Telemetry (VC-007)

- Display engine RPM, reported/estimated torque (N·m), fuel level, instant and trip-average consumption, estimated distance-to-empty, engine coolant temperature, cabin interior temperature, outside ambient temperature and other supported vehicle temperatures. Keep these separate. Label each signal’s sensor/source; an online weather estimate is not a measured outside or cabin temperature.
- Engine efficiency is a defined analysis metric, not a fictional sensor value. Distinguish reported signals, calculated estimates and unavailable signals; state the measurement units, source, timestamp and uncertainty. Remaining range is an estimate based on available fuel and recent consumption, never a guaranteed distance.
- Investigate compatible authorized OBD-II adapter or manufacturer telemetry interfaces. Availability varies by vehicle, ECU and protocol. Prefer least-privilege read-only measurements; no ECU writes, setting changes, actuator control, code clearing or safety-critical control. Do not rely on V-CAR in place of the vehicle’s native gauges or warnings.
- Keep only essential glanceable status during driving; full telemetry charts and configuration are parked-only. Do not publish vehicle or trip telemetry by default.

## Power Reserve (VC-008)

- A modern, minimal percentage gauge inspired by the concept of remaining available power; not a copy of a luxury-car gauge or a speedometer.
- If supported, show a measured or estimated current engine output versus an explicitly defined available-power reference under the current operating conditions. RPM, torque, engine characteristics and a validated reference are necessary; displacement alone cannot determine reserve. Label estimated, measured and unavailable data distinctly. Do not equate the gauge to safe acceleration or guaranteed performance.
- Keep it calm and optional in driving mode; no reward for using all available power. Add detailed technical data only in the parked dashboard.

## Instrument design references (research only)

- Rolls-Royce Phantom: Power Reserve dial beside the speedometer — [official press kit](https://newsroom.rolls-roycemotorcars.com/102ex---phantom-experimental-electric-press-kit/).
- Porsche Taycan: digital Power Meter rather than the rev counter, showing output and recuperation — [official interior design](https://newsroom.porsche.com/en/products/taycan/interior-design-18552.html).
- Toyota hybrid: CHG / ECO / PWR indicator differentiates energy regeneration, economical operation and power demand — [owner manual](https://www.toyota.com/owners/warranty-owners-manuals/digital/article/rav4%20prime/2023/om42e79u/ch03se010402).
- Hyundai N: G-force, live torque, throttle and turbo-pressure gauges — [official performance gauge manual](https://ownersmanual.hyundai.com/ivi/STD_GEN5/AVNT/EUR/English/002_Features_nmode.html).
- Ford Mustang: selectable auxiliary oil pressure, air/fuel ratio and vacuum/boost gauges — [official owner manual](https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2408476&Uid=G2408475&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G2313619&userMarket=CAN&vFilteringEnabled=False&variantid=10123).

These are references for original V-CAR gauge design, not an instruction to copy them or to add performance testing on public roads.

## Gauge Studio (VC-009)

- Modular gauge slots with selectable Power Reserve, Power Meter, G-force, torque, RPM, turbo boost, oil pressure, fuel consumption, hybrid energy and temperatures when the corresponding data is supported. Preserve map-first and voice-first priorities.
- While parked, reorder gauges, choose a preset (Minimal, Efficiency, Vehicle Health), and preview alternative modern styles. Switch between saved presets via a simple action or voice when permitted by the driving-mode restrictions. No complex layout actions while driving.
- The same underlying telemetry feeds each compatible presentation. Missing measurements are visibly unavailable, never invented. Use original designs, consistent units and readable contrast.

## Adaptive Lighting Research (VC-010)

- Goal: preserve useful road illumination while minimizing glare to oncoming and preceding vehicles, including occupants and mirror reflections. Audi Matrix LED is a relevant production reference: [Audi A3 official technical press information](https://uploads.audi-mediacenter.com/system/production/uploaded_files/30415/file/79fb4154fde2173845f46e67e3c6aac110561ffa/240409_Basisinfo_Audi_A3_PA_EN.pdf). [NHTSA ADB overview](https://www.nhtsa.gov/press-releases/nhtsa-allow-adaptive-driving-beam-headlights-new-vehicles-improving-safety-drivers).
- Camera/LiDAR recognition and a visualization of occupied traffic regions are potential future research inputs; no claim that an ordinary Android display can control headlights. Initial scope: parked/off-road simulation and read-only visual research, with no live actuation or instructions to alter a headlight beam.
- Any later vehicle-lighting system requires vehicle/OEM-compatible certified hardware, appropriate regulatory and photometric compliance in the market, qualified automotive engineering and independent safety validation. Driver's original lights and manual authority remain intact. Do not equate mirror height alone with a safe beam pattern.

## Cooperative Vehicle Context (VC-011)

- Study the V2V/V2X concept: opt-in, short-lived sharing of vehicle class (e.g. low passenger car, SUV, truck) and declared manufacturer-specified dimensions, with provenance and uncertainty. Use coarse non-identifying context; no plates, persistent track or identity. [USDOT V2X information](https://www.itskrs.its.dot.gov/benefits/essential-its/vehicle-to-everything-technology).
- A declared model height does not measure actual relative elevation, road slope, suspension/loading, mirror and eye height, nonparticipating traffic, or moment-to-moment position. Network delay or missing data makes these messages insufficient for safe aiming. Do not output an actionable recommended lighting height or use shared profile data to command lamps.
- Include curves and hills, two-way roads, and vehicles of different physical heights as future glare-reduction research scenarios; [Audi Q7 technical reference](https://www.audi-mediacenter.com/en/spacious-powerful-highly-comfortable-audi-q7-in-new-top-form-12059/download). Use only simulation or independently qualified automotive/OEM R&D for lighting behavior. An eventual certified vehicle system must work safely even when other vehicles lack V-CAR or data is unavailable or untrusted.

## Vehicle Profile (VC-012)

- During parked onboarding, select make, model, model year, body type, trim/variant and market/region (examples: Mercedes-Benz C-Class C200, BMW, Pride, Samand, Citroën 2CV). Model year and variant matter; do not assume one dimension per brand/model.
- Populate verified manufacturer or authoritative specification values: nominal height, width, length, wheelbase, engine displacement, vehicle/engine type and other available technical details. Store units, source citation and revision date; unavailable values stay unknown. Permit explicit user correction for modified vehicles, with provenance clearly marked.
- Vehicle Profile supplies telemetry context and optional coarse V2V metadata only if the owner enables exchange. Nominal factory height is not live relative height or mirror height, must not be used by itself for safety-critical light aiming, and is never assumed to identify a specific passing vehicle.

## Design safeguards

- Prioritize road attention: readable, large touch targets, day/night appearance, speech-first interaction, minimal motion and no attention-demanding interactions while driving.
- Detailed charts, customization, history and setup are parked-only.
- No incentive to accelerate, brake or corner aggressively. Audio feedback is optional, quiet, and not a substitute for safe driving.
- Do not require access to steering, brakes or other safety-critical vehicle control; start with read-only sensors where available and authorized.
- Use original visual assets and follow relevant vehicle-display rules.

## Development approach

1. Confirm Android head-unit OS, display resolution, GPS, audio and sensor availability.
2. Build a static dashboard prototype and native launcher shell; validate on emulator and parked hardware.
3. Add navigation and permission-aware voice controls first; then media integration and optional telemetry.
4. Maintain an issue-based feature backlog. Mark features implemented only after testing.

Reference: [Android for Cars](https://developer.android.com/training/cars), [driver-focused design principles](https://developer.android.com/design/ui/cars/guides/foundations/design-principles).

## 0.1.0 web prototype

Open [index.html](index.html) through a static server or GitHub Pages when enabled. The interactive web prototype includes the map-first home, voice and media demos, gauge selection and saved layouts, vehicle-profile form, Nearby Music playlist simulation, and research views. [Implementation report](docs/IMPLEMENTATION-REPORT.md) distinguishes working UI, simulation and pending integration. No native APK, actual vehicle connection, actual audio playback or road guidance.


## 0.2.0 — Instrument design studio

Seven original skins (Digital Bar, Classic Needle, Orbit Ring, Segmented, Vertical Scale, Vector Sport and Energy Flow), seven presets, 29 simulated measurements, independent per-gauge overrides, decorative accent selections and preview of changing samples. Saved settings are limited to gauge layout and appearance in the browser. Gauge customization remains parked-only. Demo scale limits are not automotive diagnostic thresholds, and no data or controls are connected to the vehicle.

Design references (not copied artwork): [Ford Mustang configurable digital cluster](https://media.ford.com/content/dam/fordmedia/fmea/South-Africa/2022/15%20SEP%2022%20All-New%20Ford%20Mustang%20Redefines%20Driving%20Freedom%20%2802%29.pdf#page=2), [Lamborghini Revuelto HMI](https://www.lamborghini.com/es-en/noticias/the-new-human-machine-interface-of-lamborghini-revuelto), [Porsche Taycan display modes](https://newsroom.porsche.com/en_US/products/taycan/interior-design-18552.html), [Toyota hybrid indicators](https://www.toyota.com/owners/warranty-owners-manuals/digital/article/rav4%20prime/2023/om42e79u/ch03se010402), [Hyundai N gauges](https://ownersmanual.hyundai.com/ivi/STD_GEN5W/AVNT/EU/English/nmode.html), [Rolls-Royce power reserve reference](https://newsroom.rolls-roycemotorcars.com/102ex---phantom-experimental-electric-press-kit/).


## Car Library (VC-013) — developer research preview
A separate public-source reference, not vehicle telemetry or an authenticated developer area. Choose a year (2021–2025 or 2026 YTD), then brand, view Focus2Move's public global ranking excerpt and separately reported manufacturer data. Public model volumes may be absent, and 2021 has partial model coverage. No source-specific measures are mixed; missing entries are not zero sales. Manufacturer model/trim/year/market-specific display dimensions, head-unit operating systems and compatibility remain future research. A genuine developer-only tab will require server-side authorization; no role or account system is built here. Do not put private information in this public preview.


### 0.2.1 — Global Best Sellers
Car Library opens a direct worldwide model ranking alongside brand search, year-specific, with the published top excerpt and model-to-brand drilldown. Peugeot official worldwide model registrations for 2021–24 added; if the selected year cannot be verified, the latest earlier disclosure is explicitly dated instead of silently substituted.


### 0.2.2 — Historical and model research
Year filter 2012–2026 and All Years. Public global model/brand excerpts preserve publisher and scope, and partial totals count only recorded numeric years; BSCB 2012–13, Focus2Move light-vehicle excerpts, 2020 passenger-car ranking, and 2021 partial evidence remain separate. Peugeot official PSA consolidated sales for 2012–20 and registrations for 2021–24 display in distinct aggregates. PSA coverage changes in May 2018. Vehicle Class and clickable model cards appear for all listed specific model rows; source-identified class/photo coverage is partial. Wikidata P18/Commons imageinfo with runtime license and attribution checks provide family-level reference photos via public endpoints, never a claim of exact generation/trim/year. Model references cover 89 specific displayed brand/name rows with photo mappings; three model-unspecified sales groupings and five category rows have no substitute image. Actual availability varies. Other fields remain unknown. No private developer accounts or compatibility claims.
