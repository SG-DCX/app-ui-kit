# Icon authoring
- Preserve uploaded brand SVG originals under `src/assets/logos/` and generate only the requested icon sizes without altering brand paths. Why: consumers must inherit authentic artwork.
- Namespace SVG definition IDs per rendered instance. Why: multiple logo gradients must not resolve to another instance.
- Keep extracted sheet paths, masks and source-sized bounds unchanged; name families in the extraction map and expose only supplied sizes. Why: one stable inventory accounts for every source group.
- Prioritize the individually supplied 16px tile chevron over the sheet for chevron-right outline/compact, retaining the original under src/assets/icons. Why: source updates must reach components and gallery without overwriting historical sheet paths.
- Keep individually supplied arrow originals in src/assets/icons and render their paths unchanged in the supplied 32px slot. Why: source geometry must not be regenerated or enlarged.

- Keep per-entry provenance for Avenir drawings and preserve extracted Contact paths with their source-origin manifest. Why: supplied artwork must not be mislabeled as reconstructed or official App artwork.

- Keep the individually supplied SG IA drawing unchanged in the supplied 32px slot, separate from TabbarIcon artwork. Why: the drawer pictogram must match the designer file without altering navigation variants.
