# R32 — Final polish and portable deployment

- Added explicit pinned/current condition labels to the comparison inspector.
- Refined menu density, optical edges, keyboard focus, input contrast and touch target sizes.
- Kept reduced-motion behavior consistent for paper-depth and notebook effects.
- Added explicit static-export mode for both procurement and assessment flows; static exports use email drafts without attempting a nonexistent API.
- Moved assessment video initialization into a local external module for simpler CSP integration.
- Refreshed deployment instructions, root/subpath Nginx examples and source documentation.
- Includes full source, both independently built static deployments, all shipped local assets, per-file hashes and package validation.

The hosted edition retains its existing database intake. Exported static editions do not send email automatically. Experiment data is illustrative and computed locally. Existing customer production data and credentials are not part of the delivery.
