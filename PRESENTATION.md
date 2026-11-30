# A 3–5 minute presentation

Before starting, open the live page or the downloaded `index.html`. Click **Reset to 0.6c** before the talk.

## 1. Set the scene — about 45 seconds

“A frame change is a change of observer. In relativity, observers moving relative to one another assign different space and time coordinates to the same event.

“Imagine a flash occurring 5 seconds after our observers pass one another, at a location 3 light-seconds from the lab origin. One light-second is the distance light travels in a second. Multiplying time by c gives both entries the same unit, so our spacetime vector is (ct, x) = (5, 3).

“The two plots show that same event relative to a shared origin. The second observer moves at 0.6 times the speed of light.”

## 2. Build the matrix — about 45 seconds

Point to γ and the matrix under **Calculation**.

“Linear algebra lets us express the frame change as r′ = Λr. Here β = v/c = 0.6 and γ = 1/√(1 − β²) = 1.25. Our vector order is time first, then space.

“The diagonal entries are γ = 1.25. The off-diagonal entries are −γβ = −0.75. The off-diagonal terms mix space with time. This is a linear map, but it does not behave like an ordinary rotation on Euclidean paper.”

## 3. Multiply it out — about 60 seconds

Read the two equations immediately below the matrix.

“Multiply each row by the event vector. The first row gives ct′ = 1.25 × 5 − 0.75 × 3 = 4 light-seconds. That corresponds to t′ = 4 seconds.

“The second row gives x′ = −0.75 × 5 + 1.25 × 3 = 0. The moving observer reaches the flash’s position: in the lab they travel 0.6 light-seconds per second for 5 seconds, which is 3 light-seconds.

“We have not moved the physical event. We changed the coordinates used to describe it.”

## 4. Find the invariant — about 60 seconds

Point to **Spacetime interval**, then move the velocity slider.

“Although the coordinates change, the squared spacetime interval does not. With our sign convention it is −(ct)² + x². In the lab that is −25 + 9 = −16. In the moving frame it is −16 + 0 = −16.

“As I move the slider, the event’s moving-frame coordinates stay on the same hyperbola. Both diagrams keep equal horizontal and vertical unit scales. The dashed lines are paths of light.

“In linear algebra terms, ΛᵀηΛ = η, where η is the diagonal matrix with entries −1 and 1. The transformation preserves the Minkowski inner product. It does not preserve the Euclidean length of our vector.”

Click **Reset to 0.6c** to return to the example.

## Questions you may get

**Why is the interval negative?** We use the metric diag(−1, 1). A timelike separation has a negative squared interval in this convention. Some books use the opposite signs; both conventions describe the same physics.

**What does 4 seconds mean?** In the moving frame the event occurs at x′ = 0 and t′ = 4 s. The observer at that frame’s origin experiences a proper time of 4 s between passing the shared origin and reaching the flash event.

**Why not use 1.0c?** γ diverges as |β| approaches 1. A frame moving exactly at light speed is not an inertial observer frame. The slider stops at ±0.99c.

**Can the transformation be undone?** Yes. Apply the same matrix with −β: Λ(−β)Λ(β) = I.

**How does this extend to 4D?** For a boost along x, keep this 2 × 2 block for (ct, x), and leave y and z unchanged.

**How was Python used?** Python computes every slider state and generates the standalone HTML. The browser displays those values and renders the diagrams. GitHub Pages serves the generated file.

## Derivation if asked

Homogeneity motivates a linear map. Since the moving origin follows x = vt and has x′ = 0, write x′ = a(x − βct). Requiring both light directions ct = ±x to remain lightlike gives ct′ = a(ct − βx). Then interval preservation gives a²(1 − β²) = 1. Choose the positive branch connected continuously to the identity at β = 0: a = γ.

For the matrix proof, write A = [[1, −β], [−β, 1]]. Direct multiplication gives AᵀηA = (1 − β²)η. Therefore ΛᵀηΛ = γ²(1 − β²)η = η.
