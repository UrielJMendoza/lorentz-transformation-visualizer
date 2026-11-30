# Verification

- Python's unittest suite passes all five test groups: exact worked example, interval/inverse across speeds and event types, light rays, invalid inputs, and every exported slider state.
- The build embeds all 199 states successfully; the extracted JavaScript passes `node --check`.
- Independent static code review confirmed the passive-transform signs, endpoint calculations, equal plot scales, invariant hyperbola, offline behavior, and keyboard guards.
- Review identified a narrow-screen matrix layout risk. At widths ≤420px the equation now uses smaller type, reduced spacing, and wrapping so groups can reflow instead of clipping.
- Interactive browser QA is not yet verified: the managed preview relay timed out, and the provided cloud browser could not initialize. These are environment limitations, not evidence of a successful UI test.

The original uploaded PDF, private draft links, credentials, local preview configuration, and caches are excluded from the published source.
