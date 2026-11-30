# Checking the presentation

Rebuild with `python build.py`. Run `python -m unittest discover -s tests -v` for the Lorentz calculations and `node tests/test_diagram.cjs` for the plot geometry at all 199 velocities.

For a browser check, open the page and move the slider to each end with the Home and End keys. Both plots and the coordinates should update. The squared interval should stay at −16 ls². Click **Reset to 0.6c** and check that the result returns to (4, 0) ls. At narrow widths the plots stack vertically.
