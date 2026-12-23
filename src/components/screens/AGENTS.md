# Preview screen composition

- Keep identifier entry and its system-keyboard adaptation in preview-only ConnectionScreen, with screen-status text outside MobileFrame; never export it as a kit component. Why: prototype steps and development annotations must not propagate as official library controls.
- Preserve Input’s associated label when hiding its visual presentation under a screen heading, and pass browser keyboard attributes through typed props. Why: avoid duplicate visible questions without losing accessible field names.

- Compose Contact with existing kit tiles and current authenticated navigation; route unavailable services to preview feedback. Why: reference screenshots must not restore legacy navigation or imply real banking actions.

- Keep connection inspector scenario data preview-only and excluded from attach; never export it from the kit barrel. Why: simulated handoff guidance must not imply a native implementation or become an official component.

- Keep relocation guided-tour state in preview routes with route-specific optional search parameters; reuse Wero motion phases for Prélèvements and Contact, viewport-bounded TooltipsSpotlight and opt-in backdrop dismissal, cancelling pending work on unmount. Resolve Contact's existing final GroupTile row as a target and group it with the cancellation tile in one spotlight, without splitting the group or simulating a Contact tab. Why: ordinary navigation and existing kit tours must keep their behavior without shipping preview state to consumers.
