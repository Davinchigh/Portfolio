/**
 * COVID-19 weekly series helpers: week labels, fold forecasts, and a simple smoothing back-test.
 */

import data from "./data.json"

/**
 * The numbers behind /projects/covid-19. data.json is written by builds-src/covid-export.py from the
 * COVID-19 repo's committed data and results, so the page shows exactly what that code produced.
 */
export const covid = data

export type ModelId = 0 | 1 | 2 | 3 | 4
export const MODEL_LABELS = ["Same as last week", "Holt-Winters, level", "Holt-Winters, damped trend", "Holt-Winters, damped trend and season", "Autoregression"]

const WEEK = 7 * 24 * 3600 * 1000
const START = Date.parse(`${data.start}T00:00:00Z`)

const FULL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
const SHORT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })

/** UTC date of week index i, counting from the series start. */
export const weekDate = (i: number) => new Date(START + i * WEEK)
/** Human label for week index i. */
export const weekLabel = (i: number, short = false) => (short ? SHORT : FULL).format(weekDate(i))

/** Index of the first week a fold forecasts. Everything before it is what the model was allowed to see. */
export const foldStart = (fold: number) => data.firstOrigin + fold * data.horizon

/** The four forecast weeks for one model and fold, with the reported values. */
export function foldForecast(model: number, fold: number) {
  const at = fold * data.horizon
  const m = data.models[model]
  return Array.from({ length: data.horizon }, (_, h) => {
    const week = foldStart(fold) + h
    const actual = data.weekly[week]
    const [mean, lo, hi] = [m.mean[at + h], m.lo[at + h], m.hi[at + h]]
    return { week, actual, mean, lo, hi, inside: actual >= lo && actual <= hi }
  })
}

/**
 * Simple exponential smoothing on log(1 + cases), scored on the same folds as the Python pipeline.
 * alpha = 1 keeps only the latest week, which makes it the naive baseline exactly.
 */
export function backtest(alpha: number) {
  let level = Math.log1p(data.weekly[0])
  let absolute = 0
  let fold = 0
  for (let i = 1; i < data.weekly.length && fold < data.folds; i++) {
    if (i === foldStart(fold)) {
      const forecast = Math.expm1(level)
      for (let h = 0; h < data.horizon; h++) absolute += Math.abs(data.weekly[i + h] - forecast)
      fold++
    }
    level = alpha * Math.log1p(data.weekly[i]) + (1 - alpha) * level
  }
  return absolute / (data.folds * data.horizon)
}
