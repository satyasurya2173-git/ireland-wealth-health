"""Save the Gapminder data that ships with Plotly to data/gapminder.csv."""
from pathlib import Path

import plotly.data

ROOT = Path(__file__).resolve().parents[1]
COLUMNS = ["country", "continent", "year", "lifeExp", "pop", "gdpPercap"]

if __name__ == "__main__":
    df = plotly.data.gapminder()[COLUMNS].sort_values(["country", "year"])
    df.to_csv(ROOT / "data" / "gapminder.csv", index=False)
    print(f"Saved {len(df)} rows, {df.country.nunique()} countries")
