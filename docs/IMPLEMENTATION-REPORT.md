# V-CAR implementation report — 0.1.0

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
| VC-007 Telemetry | Fictional RPM, torque, consumption, range, efficiency, fuel, coolant, cabin and outside temperature etc. | Read-only OBD-II/OEM integration, per-vehicle support, provenance, units, signal quality |
| VC-008 Power Reserve | Modern selectable percentage card with fictional sample | Validated available-power reference, explicit uncertainty; not a guaranteed performance measure |
| VC-009 Gauge Studio | Select, reorder, choose preset, save layout to browser, home dashboard reflects first three gauges | Native app settings and actual vehicle telemetry; validate landscape touch targets on device |
| VC-010 Adaptive Lighting | Non-actuating schematic and research explanation | OEM-compatible certified hardware, qualified automotive engineering, regulations and independent safety validation. No real lighting algorithm or recommendation in prototype |
| VC-011 Cooperative Vehicle Context / V2V | Fictional non-identifying vehicle context preview | Authenticated/certified interoperable V2X if pursued; separate from actual safety control |
| VC-012 Vehicle Profile | Make/model/year/body/trim fields, optional manual dimensions/source and preview; no profile persistence | Authoritative market/trim-specific catalog, source/year validation and corrections, account/privacy design |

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
