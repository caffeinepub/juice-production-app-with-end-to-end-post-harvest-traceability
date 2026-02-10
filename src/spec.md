# Specification

## Summary
**Goal:** Enable a public, QR-shareable traceability view for Finished Product Lots that works without Internet Identity login, including a simple animated loading indicator.

**Planned changes:**
- Backend: add a new anonymous-friendly query method in `backend/main.mo` to fetch the same trace payload as the existing authenticated trace (productLot, processingStep, inputBatches) by `lotId`, returning `null` when not found/missing.
- Frontend: add a dedicated public trace page that renders when opened via a shareable URL containing a Product Lot ID parameter (e.g., `publicLotId`), and fetches data via a new no-auth hook calling the new backend public query.
- Frontend: add a “Share via QR” action on the authenticated Product Lot detail screen that opens a dialog/sheet with a QR code for the public trace URL plus a “Copy link” control with English success feedback.
- Frontend: add a lightweight animated loading visualization on the public trace page showing “Sourcing” → “Processing” → “Final Product” while data loads, using existing icons/styles.
- Frontend: add clear English not-found and error-with-retry states for the public trace page.

**User-visible outcome:** A user can share a Finished Product Lot via a QR code/link, and anyone with the URL can open a public page (no login) to view the lot’s trace chain with an animated loading indicator and clear error/not-found handling.
