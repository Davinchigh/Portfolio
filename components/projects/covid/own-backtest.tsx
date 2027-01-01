/**
 * The visitor's own back-test: one smoothing dial, scored live on the same folds as the published models.
 */

"use client"

import { useId, useMemo, useState } from "react"
import { backtest, covid } from "@/lib/covid/backtest"
import { useWidth } from "./chart"

const FROM = 5

/** The visitor's own back-test: one smoothing dial, scored live on the same folds. */
export function OwnBacktest() {
  const [ref, width] = useWidth(560)
  const id = useId()
  const [alpha, setAlpha] = useState(30)
  const curve = useMemo(() => Array.from({ length: 101 - FROM }, (_, i) => ({ a: i + FROM, mae: backtest((i + FROM) / 100) })), [])
  const naive = covid.models[0].metrics.all.mae
  const published = covid.models[1].metrics.all.mae
  const mine = curve[alpha - FROM].mae
  const best = curve.reduce((b, c) => (c.mae < b.mae ? c : b))
  const gap = ((naive - mine) / naive) * 100

  const H = 260
  const pad = { top: 18, right: 0, bottom: 30, left: 0 }
  const [lo, hi] = [80, 130]
  const x = (a: number) => pad.left + ((a - FROM) / (100 - FROM)) * (width - pad.left - pad.right)
  const y = (v: number) => pad.top + ((hi - Math.min(hi, v)) / (hi - lo)) * (H - pad.top - pad.bottom)

  return (
    <div className="grid gap-x-14 gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>
        <label htmlFor={id} className="block text-xl tracking-[-0.015em]">
          How much should the latest week count?
        </label>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          At 100% the model believes only last week. Lower down, it leans on everything before it. Move the dial and all {covid.folds} forecasts are made and scored
          again, here in your browser.
        </p>
        <input
          id={id}
          type="range"
          min={FROM}
          max={100}
          value={alpha}
          onChange={(e) => setAlpha(Number(e.target.value))}
          aria-valuetext={`${alpha}%`}
          className="covid-dial mt-6 h-11 w-full cursor-pointer"
        />
        <p className="mt-3 text-2xl leading-snug tracking-[-0.02em]" aria-live="polite">
          At {alpha}%, it misses by <span className="text-route">{mine.toFixed(1)} cases</span> in an average week
          <span className="text-muted-foreground">
            {alpha === 100
              ? ", which is the baseline itself."
              : Math.abs(gap) < 0.5
                ? ", level with the baseline."
                : `, ${Math.abs(gap).toFixed(0)}% ${gap > 0 ? "better" : "worse"} than repeating last week.`}
          </span>
        </p>
      </div>
      <div ref={ref} className="min-w-0">
        <svg
          width="100%"
          height={H}
          viewBox={`0 0 ${width} ${H}`}
          role="img"
          aria-label={`Average weekly error for each setting. It is lowest, ${best.mae.toFixed(1)} cases, at ${best.a}%. The baseline, at 100%, is ${naive}.`}
          className="block overflow-visible"
        >
          <line x1={pad.left} x2={width - pad.right} y1={y(naive)} y2={y(naive)} className="stroke-foreground/50" />
          <text x={width - pad.right} y={y(naive) - 8} textAnchor="end" className="fill-muted-foreground text-[12px]">
            Repeating last week, {naive}
          </text>
          <path d={curve.map((c, i) => `${i ? "L" : "M"}${x(c.a).toFixed(1)} ${y(c.mae).toFixed(1)}`).join("")} fill="none" className="stroke-route" strokeWidth={2} />
          <line x1={x(alpha)} x2={x(alpha)} y1={y(mine)} y2={H - pad.bottom} className="stroke-route/50" />
          <circle cx={x(alpha)} cy={y(mine)} r={7} className="fill-route stroke-background" strokeWidth={3} />
          <line x1={pad.left} x2={width - pad.right} y1={H - pad.bottom} y2={H - pad.bottom} className="stroke-input" />
          {[FROM, 25, 50, 75, 100].map((a) => (
            <text key={a} x={x(a)} y={H - 9} textAnchor={a === FROM ? "start" : a === 100 ? "end" : "middle"} className="fill-subtle text-[11px] tabular-nums">
              {a}%
            </text>
          ))}
        </svg>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          <span className="text-foreground">Don&apos;t trust the dip.</span> {best.a}% scores {best.mae.toFixed(1)}, well under the published {published}, but it was
          found by looking at the answers. The published model had to choose its setting before each forecast, from the past alone.
        </p>
        <p className="mt-2 text-sm text-subtle">Lower is better. The vertical scale runs from {lo} to {hi}.</p>
      </div>
    </div>
  )
}
