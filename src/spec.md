# Specification

## Summary
**Goal:** Show the full ordered processing sequence for Harvest Batches and Product Lots, and rename “Pressing” to “Cold Pressing” throughout the workflow and trace UI.

**Planned changes:**
- Update the Processing Step creation UI to use “Cold Pressing” instead of “Pressing”, including all related user-facing text, and store new steps with stepType “Cold Pressing”.
- Add frontend display-mapping so any existing stepType stored as “Pressing” renders as “Cold Pressing” across all trace/workflow views (without data migration).
- Add a backend query API to return the full, ordered processing sequence for a given Product Lot ID (deterministic ordering, e.g., by startedAt; empty/null when unavailable).
- Update Product Lot Details (signed-in) and the public trace page to include an “Overall Process” section that lists the ordered step types with an empty state when no sequence is available.
- Add backend and frontend support to retrieve and display all related processing steps for a Harvest Batch in the workflow UI (“showcase everything”), ordered consistently and using the “Cold Pressing” display name where applicable.

**User-visible outcome:** Users can see an “Overall Process” sequence for product lots on both signed-in and public trace pages, see all related steps for a harvest batch in the workflow, and “Pressing” is consistently presented as “Cold Pressing” everywhere.
