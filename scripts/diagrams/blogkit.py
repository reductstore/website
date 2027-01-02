"""The diagram kit is in reduct-kit/diagrams. The img/build.py files of older
posts and of the docs still import it from here."""

import runpy
from pathlib import Path

KIT = Path(__file__).resolve().parents[2] / "reduct-kit/diagrams/blogkit.py"
globals().update({k: v for k, v in runpy.run_path(str(KIT)).items() if not k.startswith("__")})
