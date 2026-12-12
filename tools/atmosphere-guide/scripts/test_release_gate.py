import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock

spec = importlib.util.spec_from_file_location("release_gate", Path(__file__).with_name("verify-live-release.py"))
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)


class ReleaseGateTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        for route in ("field-notes/index.html", "field-notes/new/index.html"):
            p = self.root / route
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text("fixture")
        self.manifest = {"source_commit": "accepted", "files": {
            "/field-notes/": "hash", "/field-notes/new/": "hash"}}
        self.version = {"source_commit": "accepted"}
        self.verifier = Mock()
        self.verifier.fetch.side_effect = lambda path: json.dumps({
            "/publication-manifest.json": self.manifest,
            "/source-version.json": self.version}[path]).encode()

    def check(self):
        return gate.verify_release(self.verifier, self.root, "accepted")

    def test_verified(self):
        self.assertEqual(self.check(), 1)
        self.verifier.live.assert_called_once_with(expected=self.manifest)

    def test_stale_manifest(self):
        self.manifest["source_commit"] = "old"
        with self.assertRaisesRegex(ValueError, "accepted source"):
            self.check()
        self.verifier.live.assert_not_called()

    def test_missing_route(self):
        del self.manifest["files"]["/field-notes/new/"]
        with self.assertRaisesRegex(ValueError, "route mismatch"):
            self.check()
        self.verifier.live.assert_not_called()

    def test_extra_route(self):
        self.manifest["files"]["/field-notes/removed/"] = "hash"
        with self.assertRaisesRegex(ValueError, "route mismatch"):
            self.check()

    def test_stale_version(self):
        self.version["source_commit"] = "old"
        with self.assertRaisesRegex(ValueError, "source-version"):
            self.check()

    def test_failed_live_check(self):
        self.verifier.live.side_effect = ValueError("Live content mismatch")
        with self.assertRaisesRegex(ValueError, "Live content mismatch"):
            self.check()

    def test_missing_manifest(self):
        self.verifier.fetch.side_effect = OSError("404")
        with self.assertRaisesRegex(OSError, "404"):
            self.check()


if __name__ == "__main__":
    unittest.main()
