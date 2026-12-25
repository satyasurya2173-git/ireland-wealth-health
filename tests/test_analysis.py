import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
from analysis import add_gaps, fit_trends, load


@pytest.fixture(scope="module")
def gaps():
    df = load()
    return add_gaps(df, fit_trends(df))


def test_every_country_has_every_year(gaps):
    assert gaps.country.nunique() == 142
    assert (gaps.groupby("country").year.nunique() == 12).all()


def test_gaps_average_to_zero_each_year(gaps):
    assert np.allclose(gaps.groupby("year").gap.mean(), 0, atol=1e-8)


def test_log_income_fits_better_than_dollars():
    trends = fit_trends(load())
    assert (trends.r2_log > trends.r2_dollars).all()


def test_ireland_headline_numbers(gaps):
    ie = gaps[gaps.country == "Ireland"].set_index("year")
    assert ie.gap[1952] == pytest.approx(9.19, abs=0.01)
    assert ie.gap[2007] == pytest.approx(-2.51, abs=0.01)
    assert (ie.income_rank[1952], ie.income_rank[2007]) == (26, 5)
    assert (ie.life_rank[1952], ie.life_rank[2007]) == (15, 22)


def test_irish_life_expectancy_rose_every_period(gaps):
    ie = gaps[gaps.country == "Ireland"].sort_values("year")
    assert (ie.lifeExp.diff().dropna() > 0).all()
