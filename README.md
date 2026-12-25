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

## UI decisions

- **Map-first home:** the map is the main surface of the default dashboard. Other modules are compact secondary controls, not equal-priority home tiles.
- **Interaction priority:** map first, then voice commands as the primary secondary control; music comes second. Voice should be available with one simple action. Media controls stay compact and subordinate.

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

## Initial project state

Concept and requirements only. No app, APK, simulator, vehicle connection, or deployment yet.
