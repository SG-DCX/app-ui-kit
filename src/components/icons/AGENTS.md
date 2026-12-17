# Icon authoring
- Preserve uploaded brand SVG originals under `src/assets/logos/` and generate only the requested icon sizes without altering brand paths. Why: consumers must inherit authentic artwork.
- Namespace SVG definition IDs per rendered instance. Why: multiple logo gradients must not resolve to another instance.
- Keep extracted sheet paths, masks and source-sized bounds unchanged; name families in the extraction map and expose only supplied sizes. Why: one stable inventory accounts for every source group.
