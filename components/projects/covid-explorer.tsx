"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { backtest, covid, foldForecast, foldStart, weekDate, weekLabel } from "@/lib/covid/backtest"

const CHOICES = [1, 4, 0] // holt-winters level, autoregression, baseline
const SUBJECT: Record<number, string> = { 0: "repeating last week", 1: "Holt-Winters", 4: "autoregression" }
const OPENING_FOLD = 5 // 15 May 2022: the week before a wave the model did not see coming
const LOOKBACK = 16
const LAST = covid.folds - 1

/** Solid, so gridlines never show through the bars. */
const PAST = "color-mix(in srgb, hsl(var(--foreground)) 45%, hsl(var(--background)))"

const n = (v: number) => Math.round(v).toLocaleString("en-GB")

/** Draws at the real pixel width, so labels stay the same size on a phone as on a desktop. */
function useWidth(initial: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** Even, round, whole-number steps from zero: the tightest scale that still covers `max`. */
function ticks(max: number) {
  const need = Math.max(max, 4)
  const p = 10 ** Math.floor(Math.log10(need / 4))
  const options = [1, 2, 2.5, 5, 10].map((m) => m * p).filter(Number.isInteger).flatMap((step) => [3, 4, 5].map((count) => ({ step, count })))
  const { step, count } = options.filter((o) => o.step * o.count >= need).reduce((a, b) => (b.step * b.count < a.step * a.count ? b : a))
  return Array.from({ length: count + 1 }, (_, i) => i * step)
}

export function CovidExplorer() {
  const [model, setModel] = useState(1)
  const [fold, setFold] = useState(OPENING_FOLD)
  const [playing, setPlaying] = useState(false)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    if (!playing) return
    if (fold >= LAST) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => setFold((f) => Math.min(f + 1, LAST)), 500)
    return () => clearTimeout(t)
  }, [playing, fold])

  const weeks = useMemo(() => foldForecast(model, fold), [model, fold])
  const origin = foldStart(fold)
  const expected = weeks.reduce((s, w) => s + w.mean, 0)
  const happened = weeks.reduce((s, w) => s + w.actual, 0)
  const inside = weeks.filter((w) => w.inside).length

  const move = (to: number) => {
    setPlaying(false)
    setHover(null)
    setFold(Math.max(0, Math.min(LAST, to)))
  }

  return (
    <section id="explorer" className="mt-8 scroll-mt-24" aria-label="Forecast explorer">
      <p
        className="min-h-[9rem] max-w-3xl text-2xl leading-snug tracking-[-0.02em] text-muted-foreground sm:min-h-[5.5rem] sm:text-[1.9rem]"
        aria-live={playing ? "off" : "polite"}
      >
        On {weekLabel(origin - 1)}, {SUBJECT[model]} pointed to <span className="text-route">{n(expected)} cases</span> over the next four weeks. Ghana
        reported <span className="text-foreground">{n(happened)}</span>.
      </p>

      <fieldset className="mt-4 flex flex-wrap items-center gap-x-5 sm:gap-x-6">
        <legend className="sr-only">Choose a model</legend>
        {CHOICES.map((m) => (
          <label key={m} className="group inline-flex min-h-11 cursor-pointer items-center text-sm">
            <input type="radio" name="covid-model" checked={model === m} onChange={() => setModel(m)} className="peer sr-only" />
            <span className="border-b-2 border-transparent pb-1 text-muted-foreground transition-colors group-hover:text-foreground peer-checked:border-route peer-checked:text-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-amber">
              {SUBJECT[m][0].toUpperCase() + SUBJECT[m].slice(1)}
            </span>
          </label>
        ))}
      </fieldset>

      <FocusChart weeks={weeks} origin={origin} hover={hover} onHover={setHover} />
      <Readout week={hover} weeks={weeks} inside={inside} />
      <Timeline fold={fold} onMove={move} />

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={() => {
            if (!playing && fold >= LAST) setFold(0)
            setHover(null)
            setPlaying((p) => !p)
          }}
          className="ghost-button"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {playing ? "Pause" : `Play all ${covid.folds} forecasts`}
        </button>
        <p className="text-sm text-muted-foreground">Or drag the marker to stand in another week.</p>
      </div>

      <details className="mt-4 text-sm">
        <summary className="link flex min-h-11 w-fit cursor-pointer items-center">See these four weeks as a table</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full min-w-[30rem] max-w-2xl text-left tabular-nums">
            <thead className="text-subtle">
              <tr className="border-b">
                {["Week ending", "Forecast", "95% range", "Reported"].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => (
                <tr key={w.week} className="border-b">
                  <th scope="row" className="py-2 pr-4 font-normal">
                    {weekLabel(w.week)}
                  </th>
                  <td className="py-2 pr-4">{n(w.mean)}</td>
                  <td className="py-2 pr-4">
                    {n(w.lo)} to {n(w.hi)}
                  </td>
                  <td className="py-2 pr-4">
                    {n(w.actual)}
                    {!w.inside && <span className="text-muted-foreground"> (outside the range)</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}

type Week = ReturnType<typeof foldForecast>[number]

function Readout({ week, weeks, inside }: { week: number | null; weeks: Week[]; inside: number }) {
  const f = week === null ? undefined : weeks.find((w) => w.week === week)
  return (
    <div className="flex min-h-[4.5rem] flex-wrap content-center items-center gap-x-6 gap-y-1 text-sm text-muted-foreground sm:min-h-12">
      {week === null ? (
        <>
          <span className="inline-flex items-center gap-2">
            <svg width="10" height="12" aria-hidden="true">
              <rect width="10" height="12" rx="1.5" fill={PAST} />
            </svg>
            Reported before
          </span>
          <span className="inline-flex items-center gap-2">
            <svg width="10" height="12" aria-hidden="true">
              <rect x=".75" y=".75" width="8.5" height="10.5" rx="1.5" className="fill-none stroke-foreground" strokeWidth="1.5" />
            </svg>
            What happened next
          </span>
          <span className="inline-flex items-center gap-2">
            <svg width="22" height="12" aria-hidden="true">
              <rect width="22" height="12" className="fill-route/20" />
              <path d="M0 6H22" className="stroke-route" strokeWidth="2" />
            </svg>
            Forecast and 95% range
          </span>
          <span className="text-foreground sm:ml-auto">{inside} of 4 weeks landed inside the range</span>
        </>
      ) : (
        <span className="tabular-nums">
          <strong className="font-medium text-foreground">{n(covid.weekly[week])} reported</strong> in the week ending {weekLabel(week)}
          {f && `, against a forecast of ${n(f.mean)} (95% range ${n(f.lo)} to ${n(f.hi)})`}
        </span>
      )}
    </div>
  )
}

/** The last sixteen weeks the model could see, then its four forecast weeks against what was reported. */
function FocusChart({ weeks, origin, hover, onHover }: { weeks: Week[]; origin: number; hover: number | null; onHover: (w: number | null) => void }) {
  const [ref, width] = useWidth(960)
  const narrow = width < 560
  const H = narrow ? 280 : 360
  const pad = { top: 28, right: 2, bottom: 30, left: narrow ? 40 : 48 }
  const first = origin - LOOKBACK
  const count = LOOKBACK + covid.horizon
  const band = (width - pad.left - pad.right) / count
  const x = (week: number) => pad.left + (week - first + 0.5) * band

  const visible = Array.from({ length: count }, (_, i) => first + i)
  // The scale follows cases, not the top of the range, which can run to tens of thousands. A cut-off range says so.
  const peak = Math.max(...visible.map((w) => covid.weekly[w]), ...weeks.map((w) => w.mean))
  const highest = Math.max(...weeks.map((w) => w.hi))
  const scale = ticks(Math.max(peak * 1.05, Math.min(highest, Math.max(peak * 1.6, 20))))
  const top = scale[scale.length - 1]
  const y = (v: number) => pad.top + (1 - Math.min(v, top) / top) * (H - pad.top - pad.bottom)
  const base = y(0)
  const bar = Math.max(3, band * 0.64)

  const edge = (i: number) => pad.left + (LOOKBACK + i) * band
  const line = (key: "mean" | "lo" | "hi") => weeks.map((w, i) => `${i ? "L" : "M"}${edge(i)} ${y(w[key])}H${edge(i + 1)}`).join("")
  const back = weeks.map((w, i) => `L${edge(i + 1)} ${y(w.lo)}H${edge(i)}`).reverse().join("")

  const pick = (clientX: number, el: SVGSVGElement) => {
    const i = Math.floor((clientX - el.getBoundingClientRect().left - pad.left) / band)
    onHover(i >= 0 && i < count ? first + i : null)
  }

  return (
    <div ref={ref} className="mt-4">
      <svg
        width="100%"
        height={H}
        viewBox={`0 0 ${width} ${H}`}
        role="img"
        aria-label={`Cases reported each week in the sixteen weeks before ${weekLabel(origin - 1)}, then the four-week forecast with its 95% range beside what was reported. The four weeks are also in the table below.`}
        className="block touch-pan-y select-none overflow-visible"
        onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
        onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
        onPointerLeave={() => onHover(null)}
      >
        {scale.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} className="stroke-border" />
            <text x={pad.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-subtle text-[11px] tabular-nums">
              {t.toLocaleString("en-GB")}
            </text>
          </g>
        ))}
        {hover !== null && hover >= first && <rect x={x(hover) - band / 2} y={pad.top} width={band} height={base - pad.top} className="fill-foreground/[0.07]" />}
        <path d={`${line("hi")}${back}Z`} className="fill-route/20" />

        {visible.map((w) => {
          const v = covid.weekly[w]
          if (!v) return null
          const h = Math.max(1.5, base - y(v))
          return w >= origin ? (
            <rect key={w} x={x(w) - bar / 2 + 0.75} y={base - h + 0.75} width={bar - 1.5} height={Math.max(0.5, h - 0.75)} rx={1.5} className="fill-none stroke-foreground" strokeWidth={1.5} />
          ) : (
            <rect key={w} x={x(w) - bar / 2} y={base - h} width={bar} height={h} rx={Math.min(1.5, h / 2)} fill={PAST} />
          )
        })}

        <path d={line("mean")} fill="none" className="stroke-route" strokeWidth={2.5} strokeLinejoin="round" />
        <line x1={edge(0)} x2={edge(0)} y1={8} y2={base} className="stroke-foreground" />
        <text x={edge(0) - 8} y={18} textAnchor="end" className="fill-foreground text-[12px]">
          What it knew
        </text>
        {highest > top && !narrow && (
          <text x={edge(0) - 108} y={18} textAnchor="end" className="fill-subtle text-[12px]">
            The range is cut off here, it runs to {n(highest)}
          </text>
        )}
        <line x1={pad.left} x2={width - pad.right} y1={base} y2={base} className="stroke-input" />
        {visible
          .filter((w) => (w - first) % (narrow ? 7 : 4) === 0 && w < origin - 2)
          .map((w) => (
            <text key={w} x={x(w)} y={H - 9} textAnchor={w === first ? "start" : "middle"} className="fill-subtle text-[11px] tabular-nums">
              {weekLabel(w, true)}
            </text>
          ))}
        <text x={edge(0)} y={H - 9} textAnchor="middle" className="fill-foreground text-[11px] tabular-nums">
          {weekLabel(origin - 1, true)}
        </text>
      </svg>
    </div>
  )
}

/** The whole series. The marker is a native range input, so touch, mouse and keyboard all work. */
function Timeline({ fold, onMove }: { fold: number; onMove: (fold: number) => void }) {
  const [ref, width] = useWidth(960)
  const id = useId()
  const H = 92
  const base = H - 24
  const total = covid.weekly.length
  const x = (week: number) => (week / total) * width
  const origin = foldStart(fold)
  const path = useMemo(() => {
    const max = Math.max(...covid.weekly)
    return covid.weekly.map((v, i) => (v ? `M${(((i + 0.5) / total) * width).toFixed(2)} ${base}V${(base - Math.max(1, (v / max) * (base - 12))).toFixed(2)}` : "")).join("")
  }, [width, total, base])
  const years = useMemo(() => Array.from({ length: 7 }, (_, i) => 2020 + i).map((year) => ({ year, at: covid.weekly.findIndex((_, w) => weekDate(w).getUTCFullYear() >= year) })), [])
  const from = x(foldStart(0))
  const to = x(foldStart(LAST))

  return (
    <div className="mt-2 border-t pt-3">
      <label htmlFor={id} className="text-sm text-muted-foreground">
        Every week since January 2020. Forecasts start in 2022, after two years to learn from.
      </label>
      <div ref={ref} className="relative mt-1">
        <svg width="100%" height={H} viewBox={`0 0 ${width} ${H}`} aria-hidden="true" className="block overflow-visible">
          <path d={path} stroke={PAST} strokeWidth={Math.max(1, (width / total) * 0.7)} fill="none" />
          <line x1={0} x2={width} y1={base} y2={base} className="stroke-input" />
          {years.map(({ year, at }) => (
            <text key={year} x={x(at)} y={H - 5} className="fill-subtle text-[11px] tabular-nums">
              {year}
            </text>
          ))}
          <rect x={x(origin)} y={4} width={Math.max(4, x(origin + covid.horizon) - x(origin))} height={base - 4} className="fill-route/35" />
          <line x1={x(origin)} x2={x(origin)} y1={4} y2={base} className="stroke-route" strokeWidth={2} />
          <circle cx={x(origin)} cy={base} r={9} className="fill-route stroke-background" strokeWidth={3} />
        </svg>
        <input
          id={id}
          type="range"
          min={0}
          max={LAST}
          value={fold}
          onChange={(e) => onMove(Number(e.target.value))}
          aria-valuetext={`Forecast made on ${weekLabel(origin - 1)}`}
          className="covid-range absolute top-0 h-[92px] cursor-ew-resize touch-pan-y"
          style={{ left: from - 12, width: to - from + 24 }}
        />
      </div>
    </div>
  )
}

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
