# Lorentz transformation

[Open the presentation](https://urieljmendoza.github.io/lorentz-transformation-visualizer/)

Maya is on the platform and Leo is on the train. A trackside signal flashes at (ct, x) = (5, 3) light-seconds in Maya’s frame. With the train at 0.6c, Leo is beside the signal when his watch reads 4 seconds. Move the slider to change the train’s velocity or open **Show the calculation** to see the arithmetic.

Open `index.html` in a browser to present offline. [Presenter notes](PRESENTATION.md)

## Editing

`lorentz.py` calculates the coordinates. The page template, styles, and diagram code are in `web/`. Use Python 3.10 or newer to rebuild the standalone page and check the math.

```sh
python build.py
python -m unittest discover -s tests -v
```

To check the plot geometry with Node.js, run `node tests/test_diagram.cjs` after building. Commit the rebuilt `index.html` to `main` to update GitHub Pages. [Pages deployment prompt](DEPLOY_WITH_CODEX.md)

[Reference — UC Berkeley notes on Lorentz transformations](https://bohr.physics.berkeley.edu/classes/221/1112/notes/lorentz.pdf)
