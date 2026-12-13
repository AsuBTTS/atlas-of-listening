"""Restore the optional full Liszt archive recording byte for byte."""
from pathlib import Path
from hashlib import sha256

root = Path(__file__).resolve().parent
parts = sorted((root / "archive" / "liszt-rhapsody2").glob("part-*"))
data = b"".join(part.read_bytes() for part in parts)
if sha256(data).hexdigest() != "f67ce638e6571d2009b81d30c71d3306f6f6c22b9089b94e6ff723f3d93ae75a":
    raise SystemExit("Archive parts are missing or corrupted.")
target = root / "dist" / "music" / "liszt-rhapsody2.mp3"
target.write_bytes(data)
print(target)
