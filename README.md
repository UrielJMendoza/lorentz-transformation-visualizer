# Lorentz transformation

[Open the presentation](https://urieljmendoza.github.io/lorentz-transformation-visualizer/)

A flash has lab coordinates (ct, x) = (5, 3) light-seconds. At a relative velocity of 0.6c, its coordinates in the moving frame are (4, 0). The slider updates both plots, the matrix calculation, and the squared spacetime interval.

Open `index.html` in a browser to present offline. [Presenter notes](PRESENTATION.md)

## Editing

`lorentz.py` calculates the coordinates. The page template, styles, and diagram code are in `web/`. Use Python 3.10 or newer to rebuild the standalone page and check the math.

```sh
python build.py
python -m unittest discover -s tests -v
```

To check the plot geometry with Node.js, run `node tests/test_diagram.cjs` after building. Commit the rebuilt `index.html` to `main` to update GitHub Pages. [Pages deployment prompt](DEPLOY_WITH_CODEX.md)

[Reference — UC Berkeley notes on Lorentz transformations](https://bohr.physics.berkeley.edu/classes/221/1112/notes/lorentz.pdf)
