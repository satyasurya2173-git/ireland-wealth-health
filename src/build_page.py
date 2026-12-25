"""Put the data into src/page_template.html and write index.html."""
import json
from pathlib import Path

from analysis import load

ROOT = Path(__file__).resolve().parents[1]

if __name__ == "__main__":
    rows = [
        [country,
         g.lifeExp.round(2).tolist(),
         g.gdpPercap.round().astype(int).tolist(),
         (g["pop"] / 1e6).round(2).tolist()]
        for country, g in load().sort_values(["country", "year"]).groupby("country")
    ]
    data = "[\n" + ",\n".join(json.dumps(r, separators=(",", ":")) for r in rows) + "]"
    template = (ROOT / "src" / "page_template.html").read_text(encoding="utf-8")
    (ROOT / "index.html").write_text(template.replace("/*DATA*/", data), encoding="utf-8")
    print("Wrote index.html")
