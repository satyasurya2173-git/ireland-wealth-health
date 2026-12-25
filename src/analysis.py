"""Compare each country's life expectancy with what its income predicts.

For every year, fit lifeExp = intercept + slope * log10(gdpPercap) across all
countries. A country's gap is its actual minus its predicted life expectancy.
"""
import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]


def load():
    df = pd.read_csv(ROOT / "data" / "gapminder.csv")
    if df.isna().any().any():
        raise ValueError("Missing values in the data")
    if df.duplicated(["country", "year"]).any():
        raise ValueError("Duplicate country-year rows")
    return df


def r_squared(x, y):
    return np.corrcoef(x, y)[0, 1] ** 2


def fit_trends(df):
    """One row per year: the trend line and how well income explains life expectancy."""
    rows = []
    for year, g in df.groupby("year"):
        x = np.log10(g.gdpPercap)
        slope, intercept = np.polyfit(x, g.lifeExp, 1)
        rows.append({
            "year": year,
            "intercept": intercept,
            "slope": slope,
            "years_per_doubling": slope * np.log10(2),
            "r2_log": r_squared(x, g.lifeExp),
            "r2_dollars": r_squared(g.gdpPercap, g.lifeExp),
        })
    return pd.DataFrame(rows)


def add_gaps(df, trends):
    """Add expected life expectancy, the gap, and yearly ranks (1 = highest)."""
    out = df.merge(trends[["year", "intercept", "slope"]], on="year")
    out["expected"] = out.intercept + out.slope * np.log10(out.gdpPercap)
    out["gap"] = out.lifeExp - out.expected
    by_year = out.groupby("year")
    out["income_rank"] = by_year.gdpPercap.rank(ascending=False, method="min").astype(int)
    out["life_rank"] = by_year.lifeExp.rank(ascending=False, method="min").astype(int)
    return out.drop(columns=["intercept", "slope"])


def main():
    df = load()
    trends = fit_trends(df)
    gaps = add_gaps(df, trends)
    ireland = gaps[gaps.country == "Ireland"]
    results = ROOT / "results"
    results.mkdir(exist_ok=True)
    trends.round(4).to_csv(results / "trends_by_year.csv", index=False)
    gaps.round(3).to_csv(results / "gaps_all_countries.csv", index=False)
    first, last = ireland.iloc[0], ireland.iloc[-1]
    summary = {
        "countries": int(df.country.nunique()),
        "ireland_income_multiple": round(float(last.gdpPercap / first.gdpPercap), 2),
        "ireland_life_gain_years": round(float(last.lifeExp - first.lifeExp), 2),
        "ireland_gap_1952": round(float(first.gap), 2),
        "ireland_gap_2007": round(float(last.gap), 2),
        "ireland_income_rank": [int(first.income_rank), int(last.income_rank)],
        "ireland_life_rank": [int(first.life_rank), int(last.life_rank)],
        "r2_log_2007": round(float(trends.r2_log.iloc[-1]), 3),
        "r2_dollars_2007": round(float(trends.r2_dollars.iloc[-1]), 3),
    }
    (results / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
