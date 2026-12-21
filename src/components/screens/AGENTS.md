# Preview screen composition

- Keep identifier entry and its system-keyboard adaptation in preview-only ConnectionScreen, with screen-status text outside MobileFrame; never export it as a kit component. Why: prototype steps and development annotations must not propagate as official library controls.
- Preserve Input’s associated label when hiding its visual presentation under a screen heading, and pass browser keyboard attributes through typed props. Why: avoid duplicate visible questions without losing accessible field names.
