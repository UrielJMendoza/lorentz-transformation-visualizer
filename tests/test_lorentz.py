"""Independent mathematical checks for the presentation's calculations."""
import math
import unittest

from lorentz import boost, states


class LorentzTests(unittest.TestCase):
    def test_worked_example(self):
        result = boost(5, 3, 0.6)
        self.assertAlmostEqual(result['gamma'], 1.25)
        self.assertAlmostEqual(result['ct_prime'], 4)
        self.assertAlmostEqual(result['x_prime'], 0)
        self.assertEqual(result['matrix'], [[1.25, -0.75], [-0.75, 1.25]])

    def test_interval_and_inverse_across_speeds(self):
        for beta in (-0.99, -0.6, 0, 0.6, 0.99):
            for ct, x in ((5, 3), (3, 5), (5, 5), (0, 0), (-5, 3)):
                with self.subTest(beta=beta, ct=ct, x=x):
                    result = boost(ct, x, beta)
                    self.assertAlmostEqual(-result['ct_prime']**2 + result['x_prime']**2,
                                           -ct**2 + x**2, places=9)
                    restored = boost(result['ct_prime'], result['x_prime'], -beta)
                    self.assertAlmostEqual(restored['ct_prime'], ct, places=10)
                    self.assertAlmostEqual(restored['x_prime'], x, places=10)

    def test_null_rays_remain_on_light_cone(self):
        for beta in (-0.99, 0, 0.99):
            for x in (-5, 5):
                result = boost(5, x, beta)
                self.assertAlmostEqual(abs(result['x_prime']), result['ct_prime'])

    def test_invalid_inputs(self):
        for beta in (-1.1, -1, 1, 1.1, math.inf, math.nan):
            with self.subTest(beta=beta), self.assertRaises(ValueError):
                boost(5, 3, beta)
        for ct, x in ((math.inf, 3), (5, math.nan)):
            with self.assertRaises(ValueError):
                boost(ct, x, 0.6)

    def test_exported_states_cover_slider_and_preserve_metric(self):
        data = states()
        self.assertEqual(len(data), 199)
        self.assertEqual(data[0]['beta'], -0.99)
        self.assertEqual(data[-1]['beta'], 0.99)
        self.assertEqual(data[159]['beta'], 0.6)
        for state in data:
            self.assertAlmostEqual(state['interval'], -16, places=9)
            a, b = state['matrix'][0]
            self.assertAlmostEqual(-a*a+b*b, -1, places=10)


if __name__ == '__main__':
    unittest.main()
