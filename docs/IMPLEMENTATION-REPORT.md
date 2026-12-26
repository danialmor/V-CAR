# V-CAR implementation report — 0.2.2

## Delivery status

Interactive English-language web prototype, intended for a landscape Android car-display UI and responsive phone/tablet preview. This is not a native Android launcher, APK, production navigation app, or certified vehicle system. No actual user location, microphone, vehicle telemetry, media audio, networking or vehicle controls are accessed. All vehicle values and nearby sessions are fictional.

| Feature | Delivered in the web prototype | Remaining work |
|---|---|---|
| VC-001 Map-first home | Working dashboard, responsive navigation, simulated parked/driving restrictions, original dark/light presentation | Native Android launcher role and APK, real head-unit testing |
| VC-002 Navigation | Leaflet map using view-only OSM tiles (when reachable), fixed Tehran example and fallback schematic, interactive zoom/pan, example path only | GPS consent, routing, guidance, offline data, production map provider and traffic |
| VC-003 Media | Demo previous/play/pause/next, illustrative track metadata | Authorized Spotify/SoundCloud/other provider playback and Android installed-app launch; no audio transfer |
| VC-004 Voice | Text command demo, Persian command for fuel reading, voice-first visual placement | Actual speech recognition and synthesis, permissions, native integration and Persian accuracy validation |
| VC-005 Driving feedback | Sample G-force/torque/RPM instruments, simulated driving-state restrictions | Sensor validation and non-distracting optional feedback; no public-road performance gamification |
| VC-006 Nearby Music | Opt-in fictional presence, nearby/city/province scope, provider filter, shared-playlist examples, join/leave and first-listener notification simulation | Real presence, secure ephemeral sessions, mutual opt-in/privacy, playlist provider links and permissions, notification/revocation. No redistribution of audio |
| VC-007 Telemetry | 29 fictional numeric readings: speed, RPM, torque, power, fuel, range, oil pressure/temperature, transmission fluid temperature/pressure, hybrid flow and battery, cabin/outside/coolant temperature and others. | Read-only OBD-II/OEM integration, per-vehicle support, provenance, units, signal quality |
| VC-008 Power Reserve | Modern selectable percentage card with fictional sample | Validated available-power reference, explicit uncertainty; not a guaranteed performance measure |
| VC-009 Gauge Studio | Select and reorder 29 sample instruments, seven original skins, seven presets, individual overrides, color and moving preview; browser layout settings; first three on home | Native app settings and actual vehicle telemetry; validate landscape touch targets on device |
| VC-010 Adaptive Lighting | Non-actuating schematic and research explanation | OEM-compatible certified hardware, qualified automotive engineering, regulations and independent safety validation. No real lighting algorithm or recommendation in prototype |
| VC-011 Cooperative Vehicle Context / V2V | Fictional non-identifying vehicle context preview | Authenticated/certified interoperable V2X if pursued; separate from actual safety control |
| VC-012 Vehicle Profile | Make/model/year/body/trim fields, optional manual dimensions/source and preview; no profile persistence | Authoritative market/trim-specific catalog, source/year validation and corrections, account/privacy design |
| VC-013 Car Library | Separate developer preview with brand and year navigation (2021–2026), public ranked excerpts, separate official manufacturer disclosures and source links; 2026 is incomplete | Complete model-by-brand coverage, display dimension/OS/model/trim research, authorized developer profile and server-side role isolation |

## Source and implementation notes

- Leaflet 1.9.4 (pinned with official integrity hashes): https://leafletjs.com/examples-v1/quick-start/
- OpenStreetMap tile server is used only for the normal interactive demo viewport. Attribution is visible: https://www.openstreetmap.org/copyright and https://operations.osmfoundation.org/policies/tiles/.
- The placeholder Tehran path is illustrative, not a road route or safety guidance.
- Saved local state is limited to gauge layout. All other data are sample or session-only.
- This prototype does not play, fetch, or share copyrighted audio. Playlist examples are fictional metadata. Production integration will use authorized provider mechanisms only.
- UI honors a simulated parked/driving toggle; it does not detect actual motion and is not validated for on-road use.
- Android documentation: https://developer.android.com/training/cars and https://developer.android.com/design/ui/cars/guides/foundations/design-principles.

## Prioritized next work

1. Confirm the head-unit OS/version, screen size, local Android test environment and permissions.
2. Build native Android launcher shell, map navigation and actual voice interaction.
3. Integrate media through supported provider and installed-app APIs.
4. Verify read-only vehicle telemetry on compatible parked hardware.
5. Design privacy-preserving optional regional playlist discovery and provider metadata.
6. Obtain authoritative vehicle-spec data. Keep adaptive lighting/V2V safety research separate from the launcher.

## Test scope

Static syntax and structure validation; automated browser smoke checks cover mock interactions and responsive layout, not physical hardware, actual road navigation, media playback, real sensors or security interoperability.

## 0.2.0 design update
All instrument scales and values are illustrative with explicit labels; decorative red is not a warning, and supported metrics remain vehicle-specific. Browser tests cover appearance selection, needle response to sample change, saved layout and overrides, responsive preview and simulated parked restrictions. No claim of physical head-unit or actual telemetry acceptance.

## Car Library source discipline
2026 snapshots are January–October (Focus2Move, published 1 December), not year-end. Historical brand quantities are rounded, and source-reported growth values are used without recalculating across differing published snapshots. Model rankings cover public excerpts, not every brand lineup. 2021 compact-car source gives only partial global evidence; ambiguous 2022 ranks are left unknown. 2025 and 2026 exact units may be paywalled. Porsche and Lamborghini customer deliveries are shown separately; Aston Martin wholesales and Ferrari shipments are not comparable with registrations. Model counts unavailable from official sources remain unknown. Public-source research only; this tab is not yet private and contains no private vehicle information. Future true developer-only authorization is not implemented.

## 0.2.1 discoverability and source coverage
The Global Best Sellers panel displays the public ranked excerpt independent of brand search, supports year changes, and opens a model's brand when clicked. Peugeot manufacturer registration disclosures expand historical model coverage (2021–24); missing years use a separately labeled latest earlier source, never as current-year numbers. No full worldwide least-seller list is claimed.

## 0.2.2 historical coverage and photographs
2012–2026 year selector plus All Years. Historical rankings use individually linked BSCB and Focus2Move snapshots; 2020 passenger-car scope and 2021 partial data remain distinct. All Years displays sums of known numeric entries with contributing years; no zero imputation or cross-publisher/metric totals. Peugeot 2012–20 consolidated PSA model sales and 2021–24 registration series are shown separately. The May 2018 coverage change is disclosed. Every specific listed model is clickable; class and image are shown only for verified reference mappings, 89 specific displayed brand/name rows with photo mappings; three ambiguous sales groupings and five category rows intentionally have no model-specific image. Commons imageinfo license/credit must pass an allow-list; title/author strings rendered as text, no untrusted HTML, direct HTTPS Commons links, no closed-license photos. Family-level reference photos may show different trim or generation. Body class can vary by generation or market. Manufacturer compatibility, exact display dimensions/OS, complete global per-model counts and true developer-side access control remain pending.
