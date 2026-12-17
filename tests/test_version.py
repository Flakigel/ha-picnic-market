"""Public and internal distribution files must refer to the same version."""

import json
from pathlib import Path
import tomllib

ROOT = Path(__file__).resolve().parents[1]


def test_release_metadata_matches_manifest() -> None:
    manifest = json.loads((ROOT / "custom_components/picnic_market/manifest.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    assert tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"]["version"] == version
    assert json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"] == version
    lock = json.loads((ROOT / "package-lock.json").read_text(encoding="utf-8"))
    assert lock["version"] == lock["packages"][""]["version"] == version
    assert f"## {version}" in (ROOT / "CHANGELOG.md").read_text(encoding="utf-8").splitlines()
