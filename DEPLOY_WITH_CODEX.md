# Copy-and-paste Codex deployment prompt

Use a Codex chat with computer control available and a browser you can sign in to. The source is already committed to this repository; the remaining setup is GitHub Pages. Paste everything in the block below.

```text
Use computer control to deploy my existing presentation through GitHub Pages.

Repository: https://github.com/UrielJMendoza/lorentz-transformation-visualizer
Pages settings: https://github.com/UrielJMendoza/lorentz-transformation-visualizer/settings/pages
Expected site: https://urieljmendoza.github.io/lorentz-transformation-visualizer/

I authorize publishing this repository's presentation publicly on GitHub Pages and saving the required Pages settings. Use the existing repository. The generated index.html and .nojekyll are already on main. Keep hosting on GitHub Pages.

1. Read the available computer-use instructions and inspect the browser. Open the repository's Pages settings. Use the GitHub UI for this setup: the API connection previously allowed code uploads but denied Pages configuration.
2. If sign-in, two-factor authentication, or human verification is required, let me complete that step, then resume. Do not ask me to paste passwords, tokens, or recovery codes into chat. If computer control is unavailable, explain the tool failure; do not claim deployment succeeded.
3. Inspect the existing Pages configuration first. If the intended site is already deployed, preserve its working configuration and verify it. Otherwise choose “Deploy from a branch,” select main and /(root), and click Save. Do not change repository visibility, delete anything, or add a custom domain.
4. Follow the Pages deployment status or the pages-build-deployment workflow in Actions until it succeeds. On failure, inspect the actual error. If a source repair is needed, inspect the repository instructions, edit the source template, run python build.py and python -m unittest discover -s tests -v, commit the generated index.html with the change, and push normally without force. Node users can also run node tests/test_diagram.cjs after building. Never edit only the generated HTML.
5. Open the actual published URL, refresh if needed, and verify the redesigned FRAME / SHIFT presentation renders. Confirm the dark green controls, two plots, and four explanation steps are visible. Test the slider, presets, step navigation, and full-screen button where supported. At “Worked example,” beta must be 0.60, gamma 1.250, ct′ 4.000 ls, x′ 0.000 ls, and the squared interval −16.000 ls². Check negative and near-light speeds and narrow mobile layout for clipping. Report any browser checks you cannot perform.
6. Return the verified live GitHub Pages URL and a screenshot of the finished page. Distinguish source upload, successful deployment, and browser verification; only claim each after observing it.

Proceed through deployment without asking again for permission to publish. Pause for login or an actual blocker.
```
