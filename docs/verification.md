# Verification

- Python's unittest suite passes all five test groups: exact worked example, interval/inverse across speeds and event types, light rays, invalid inputs, and every exported slider state.
- The build embeds all 199 states successfully; the extracted JavaScript passes `node --check`.
- The redesigned SVG geometry passes Node assertions for all 199 states: both events stay in bounds, both panels use the same unit scale, and all light rays have 45-degree slopes.
- Independent static code review confirmed the passive-transform signs, endpoint calculations, equal plot scales, invariant hyperbola, offline behavior, and keyboard guards.
- Review identified a narrow-screen matrix layout risk. The equation now permits wrapping at every width, with smaller type and spacing at widths ≤420px. Coordinate readouts can wrap on small screens as well.
- Interactive browser QA is not yet verified: the managed preview relay timed out, and the provided cloud browser could not initialize. These are environment limitations, not evidence of a successful UI test.

The original uploaded PDF, private draft links, credentials, local preview configuration, and caches are excluded from the published source.

GitHub source upload was verified against the built HTML. GitHub Pages configuration remains a separate step: the connected API denied the setting change, the site was not available at last check, and the computer-control tool fails to initialize. DEPLOY_WITH_CODEX.md supplies the authorized UI deployment and verification steps for a computer-use-capable session.
