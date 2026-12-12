import unittest
from tools.annotations import check

class Quality(unittest.TestCase):
    def test_gate(self):
        job = dict(name='fixture', conclusion='success')
        for level in ('warning', 'failure'):
            with self.assertRaises(ValueError):
                check([job], lambda _: [dict(annotation_level=level)])
        for state in ('failure', 'cancelled', 'skipped', None):
            with self.assertRaises(ValueError):
                check([dict(job, conclusion=state)], lambda _: [])
        with self.assertRaises(ValueError):
            check([], lambda _: [])
        check([job], lambda _: [])
