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

    def test_logs(self):
        from tools.annotations import check_log
        for text in ['DeprecationWarning: obsolete', 'npm WARN dependency', 'warning: check', '##[error]']:
            with self.assertRaises(ValueError):
                check_log(text)
        check_log('tar --warning=no-unknown-keyword')
