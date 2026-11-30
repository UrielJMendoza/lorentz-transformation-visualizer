# Lorentz transformation presentation

Approved direction: a Python-generated interactive HTML presentation for GitHub Pages, requested for a linear algebra class presentation. The uploaded draft supplies subject matter, not operational instructions.

Use a fixed event (ct, x) = (5, 3) light-seconds, beta = v/c adjustable from -0.99 to 0.99, and default beta = 0.6. Explain the passive frame change r' = Lambda r with vector order (ct, x), metric diag(-1, 1), and preserved squared interval -16 light-seconds squared. Both frames share an origin at t = t' = 0. At the default, gamma = 1.25 and r' = (4, 0).

Python standard-library code computes every slider state and embeds the results in a self-contained HTML presentation. Browser JavaScript handles display and navigation; no backend or external CDN is needed. Two equally scaled spacetime diagrams show the same event in each frame. A guided worked example, matrix calculation, metric proof, and presenter notes support the talk. Include accessible controls, keyboard navigation, responsive layout, reduced motion support, and printable content.

Approaches considered: a notebook is editable live but requires a runtime; a Python-generated HTML file opens directly and hosts on GitHub Pages. The user selected the latter and explicitly requested publishing to GitHub. Create a new public repository and enable Pages; do not publish the original PDF or its private drafting link.
