/**
 * COVID-19 data tests: the weekly series, fold bounds, published error and the naive baseline.
 */

import { describe, expect, it } from "vitest"
import { backtest, covid, foldForecast, foldStart, weekDate } from "../lib/covid/backtest"

/** Mean absolute error rebuilt from the stored forecasts, to check the published metrics. */
const maeFromForecasts = (model: number) => {
  let sum = 0
  for (let f = 0; f < covid.folds; f++) for (const w of foldForecast(model, f)) sum += Math.abs(w.actual - w.mean)
  return sum / (covid.folds * covid.horizon)
}

describe("covid-19 back-test data", () => {
  it("covers the whole weekly series, ending where the repo says it ends", () => {
    expect(weekDate(covid.weekly.length - 1).toISOString().slice(0, 10)).toBe(covid.end)
    expect(covid.weekly.reduce((a, b) => a + b, 0)).toBe(172843)
  })

  it("never forecasts past the data", () => {
    expect(foldStart(covid.folds - 1) + covid.horizon).toBeLessThanOrEqual(covid.weekly.length)
  })

  it("gives the same error from the forecasts as the published metrics", () => {
    covid.models.forEach((m, i) => expect(Math.abs(maeFromForecasts(i) - m.metrics.all.mae)).toBeLessThan(0.2))
  })

  it("counts the same share of weeks inside the 95% range as the published metrics", () => {
    covid.models.forEach((m, i) => {
      let inside = 0
      for (let f = 0; f < covid.folds; f++) inside += foldForecast(i, f).filter((w) => w.inside).length
      expect(Math.abs((inside / (covid.folds * covid.horizon)) * 100 - m.metrics.all.coverage)).toBeLessThan(1.3)
    })
  })

  it("reproduces the naive baseline when alpha is 1", () => {
    expect(backtest(1)).toBeCloseTo(113.357, 2)
  })
})
