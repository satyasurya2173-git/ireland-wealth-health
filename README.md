# Ireland's Wealth and Health, 1952–2007

Ireland got rich faster than it got long-lived. This project measures by how much, using Gapminder
data for 142 countries, a yearly regression of life expectancy on log income, and an interactive web page.

![The interactive page](results/page.png)

**[Open the live page](https://satyasurya2173-git.github.io/ireland-wealth-health/)**, or download the repo and open `index.html` in a browser.

## Skills and tools

| Area | Used for |
|---|---|
| **Python** (pandas, NumPy) | data checks, yearly least-squares regressions, residuals, R², ranks |
| **pytest** | testing the data and the headline numbers |
| **JavaScript and SVG** | animated bubble chart, rank chart, tooltips and country picker, with no chart library |
| **HTML and CSS** | responsive page with dark mode and keyboard-friendly controls |
| **Git and GitHub Pages** | version control and hosting |

## Key findings

| Ireland | 1952 | 2007 |
|---|---|---|
| Income per person (inflation-adjusted) | $5,210 | $40,676 |
| Life expectancy | 66.9 | 78.9 |
| Income rank of 142 | 26th | 5th |
| Life expectancy rank of 142 | 15th | 22nd |
| **Life expectancy compared with what income predicts** | **+9.2 years** | **−2.5 years** |

- Income grew 7.8 times while life expectancy rose 12 years. It rose in every period, but the
  expectation set by income rose faster.
- Across countries, each doubling of income went with about 5.0 more years of life in 2007, down from 6.1 in 1952.
- Log income explains 65% of the 2007 variation in life expectancy. Plain dollars explain 46%.

## The page

Plain HTML, CSS and JavaScript, with the charts drawn in SVG and no charting library.

- Play the years from 1952 to 2007, or drag the slider.
- Click any dot, or use the menu, to run the same analysis for another country.
- Switch income between log and linear to see why the scale matters.
- Works on phones and in dark mode.

## How to run

```bash
pip install -r requirements.txt
python src/get_data.py      # data/gapminder.csv
python src/analysis.py      # results/*.csv, results/summary.json
python src/build_page.py    # index.html
pytest -q                   # 5 tests
```

## Project structure

```
index.html               the finished interactive page
src/get_data.py          save the Gapminder data that ships with Plotly
src/analysis.py          data checks, yearly regressions, gaps and ranks
src/build_page.py        combine template, styles, script and data
src/page_template.html   page text and structure
src/page.css             page design, dark mode and phone layout
src/page.js              charts, animation and interaction
tests/test_analysis.py   checks on the data and the headline numbers
results/                 CSV tables, JSON summary, screenshot
```

## Method

For each year, fit `life expectancy = a + b × log10(income)` by least squares, with every country
counted equally. A country's gap is its actual life expectancy minus the fitted value.

## Limitations

- **Correlation, not causation.** Income may improve health, health may improve income, and other factors drive both.
- **Irish GDP overstates Irish incomes** because multinational profits inflate it. Modified GNI (GNI*) would be a fairer measure.
- **The trend expects too much of rich countries**, since life expectancy levels off at high incomes. In 2007, 12 of the 20 richest countries sat below the line.
- **The data ends in 2007**, before the financial crisis and the pandemic.

## Data

[Gapminder](https://www.gapminder.org/data/), as packaged with Plotly (`plotly.data.gapminder`).

## Author

Satya Surya Narayana Karnatakapu · [GitHub](https://github.com/satyasurya2173-git) · [LinkedIn](https://www.linkedin.com/in/ss-narayana-karnatakapu/)
