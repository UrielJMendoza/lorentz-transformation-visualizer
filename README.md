# Frame / Shift

An interactive worked example of a **Lorentz transformation**, built with Python for a linear algebra presentation.

**GitHub Pages address after publication:** https://urieljmendoza.github.io/lorentz-transformation-visualizer/

Until publication, open the included `index.html` directly in your browser.

**Finish hosting with Codex:** [Copy the computer-use deployment prompt](DEPLOY_WITH_CODEX.md). It walks through the existing repository's GitHub Pages settings and verifies the published presentation.

Move the velocity slider to watch one event change coordinates in two spacetime diagrams. The matrix, multiplication steps, and spacetime interval update together. Choose **Worked example** to return to the clean numbers, then use the four explanation buttons or the left/right arrow keys to guide your talk. Full screen is available where supported.

## The worked example

An event has lab coordinates `(ct, x) = (5, 3)` light-seconds. The second frame moves at `v = 0.6c` in the positive x direction. Both origins coincide when `t = t′ = 0`.

```text
β = v/c = 0.6
γ = 1 / sqrt(1 − β²) = 1.25

[ ct′ ]   [  1.25  −0.75 ] [ 5 ]   [ 4 ]
[  x′ ] = [ −0.75   1.25 ] [ 3 ] = [ 0 ] light-seconds

ct′ = 1.25(5) − 0.75(3) = 4 light-seconds → t′ = 4 seconds
 x′ = −0.75(5) + 1.25(3) = 0 light-seconds

Δs²  = −5² + 3² = −16 light-seconds²
Δs′² = −4² + 0² = −16 light-seconds²
```

This is a passive coordinate transformation for the same event, relative to the shared origin. The vector order is `(ct, x)` and the Minkowski metric is `η = diag(−1, 1)`. The preservation law is `ΛᵀηΛ = η`; the ordinary Euclidean dot product is not preserved. Motion is along x; y and z are unchanged. Negative beta reverses the relative velocity. Values with `|β| ≥ 1` are excluded.

## Run or edit it

Requires **Python 3.10+**. There are **no third-party dependencies**.

```bash
git clone https://github.com/UrielJMendoza/lorentz-transformation-visualizer.git
cd lorentz-transformation-visualizer
python build.py
python -m unittest discover -s tests -v
```

Open `index.html` directly in your browser. It works offline, including the controls. You can also run `python -m http.server 8001` and visit `http://localhost:8001`.

Python computes 199 states from `−0.99c` to `+0.99c` in increments of `0.01c`. `build.py` embeds their coordinates and matrices in one HTML file. JavaScript selects these Python-computed states and draws the SVG diagrams; no Python server runs on GitHub Pages.

| File | Purpose |
| --- | --- |
| `lorentz.py` | Reusable Lorentz boost and slider-state calculations |
| `build.py` | Generate the standalone presentation |
| `web/presentation.html` | Editable layout, styles, and display interactions |
| `web/presentation.css` | Editorial styling, responsive layout, and print styles |
| `web/diagram.js` | Shared-scale SVG plot geometry, inlined into the final page |
| `index.html` | Generated presentation served by GitHub Pages |
| `tests/test_lorentz.py` | Worked example, inverse, metric, and light-cone checks |
| `PRESENTATION.md` | Presenter script and common questions |
| `DEPLOY_WITH_CODEX.md` | Computer-use prompt to finish and verify GitHub Pages hosting |

After editing the template or Python calculations, run `python build.py` and commit the regenerated `index.html`.

The CSS and diagram code are also embedded by the build, so `index.html` stays self-contained. If Node.js is installed, run `node tests/test_diagram.cjs` after building for additional checks of every slider state's plot bounds, equal unit scales, and light-cone angles. Node.js is not required to build or use the presentation.

## GitHub Pages

The repository serves `index.html` from **main / (root)**. If recreating the project, open **Settings → Pages → Build and deployment → Deploy from a branch**, choose **main** and **/(root)**, then save. GitHub normally publishes the page within a few minutes.

Download or clone the repository before your talk and keep `index.html` as an offline backup. Browser printing creates a handout with all four explanation steps.

## Mathematical reference

[UC Berkeley Physics 221 notes: Lorentz transformations](https://bohr.physics.berkeley.edu/classes/221/1112/notes/lorentz.pdf).

This visualization follows the Lorentz-transform topic and sign convention in the supplied project draft. The original draft and its private editing links are not included in this repository.
