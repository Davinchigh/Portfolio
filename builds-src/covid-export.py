"""Turns the COVID-19 repo's committed data and results into lib/covid/data.json for /projects/covid-19.

Run from the COVID-19 repo with its virtual environment active:
    python <portfolio>/builds-src/covid-export.py <portfolio>/lib/covid/data.json
"""
import json
import subprocess
import sys

import pandas as pd

sys.path.insert(0, ".")
from src.data import load_ghana, to_weekly  # noqa: E402

weekly = to_weekly(load_ghana())
cv = pd.read_csv("results/cv_forecasts.csv", parse_dates=["week_ending"])
metrics = pd.read_csv("results/metrics.csv")
stationarity = pd.read_csv("results/stationarity.csv")

position = {d: i for i, d in enumerate(weekly.index)}
models = []
for name, g in cv.groupby("model", sort=False):
    g = g.sort_values(["fold", "week_ending"])
    assert all(weekly[d] == a for d, a in zip(g.week_ending, g.actual)), name
    row = lambda scope: metrics[(metrics.model == name) & (metrics.scope.str.startswith(scope))].iloc[0]
    models.append({
        "name": name,
        "mean": g["mean"].round(1).tolist(),
        "lo": g["lo"].round(1).tolist(),
        "hi": g["hi"].round(1).tolist(),
        "metrics": {k: {"mae": round(float(row(s).MAE), 1), "rmse": round(float(row(s).RMSE), 1), "mape": round(float(row(s).MAPE_nonzero_pct), 1), "coverage": round(float(row(s).PI95_coverage_pct), 1)}
                    for k, s in {"all": "all", "wave": "wave", "post": "post"}.items()},
    })

first = cv[cv.model == models[0]["name"]].sort_values("week_ending").week_ending.iloc[0]
out = {
    "commit": subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip(),
    "start": weekly.index[0].strftime("%Y-%m-%d"),
    "end": weekly.index[-1].strftime("%Y-%m-%d"),
    "weekly": [int(v) for v in weekly],
    "firstOrigin": position[first],
    "folds": int(cv.fold.nunique()),
    "horizon": 4,
    "models": models,
    "stationarity": stationarity.round(4).to_dict("records"),
}
with open(sys.argv[1], "w", encoding="utf8", newline="\n") as f:
    json.dump(out, f, separators=(",", ":"))
print(out["commit"], len(out["weekly"]), out["start"], out["end"], out["firstOrigin"], out["folds"], sum(out["weekly"]))
