"""Lorentz boosts in the (ct, x) plane, using eta = diag(-1, 1)."""
import math


def boost(ct: float, x: float, beta: float) -> dict:
    """Express an event in a frame moving at v = beta*c along +x.

    Coordinates ct and x use the same distance unit. Both frame origins
    coincide at t = t' = 0. This is a passive change of coordinates.
    """
    if not all(math.isfinite(value) for value in (ct, x, beta)):
        raise ValueError('Coordinates and beta must be finite.')
    if abs(beta) >= 1:
        raise ValueError('An inertial frame must have |beta| < 1.')
    gamma = 1 / math.sqrt(1 - beta * beta)
    ct_prime = gamma * (ct - beta * x)
    x_prime = gamma * (x - beta * ct)
    return {
        'beta': beta,
        'gamma': gamma,
        'matrix': [[gamma, -gamma * beta], [-gamma * beta, gamma]],
        'ct_prime': ct_prime,
        'x_prime': x_prime,
        'interval': -ct_prime**2 + x_prime**2,
    }


def states() -> list[dict]:
    """Precompute each slider position in Python for an offline HTML file."""
    return [boost(5, 3, hundredths / 100) for hundredths in range(-99, 100)]
