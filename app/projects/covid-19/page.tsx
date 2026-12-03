import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { CovidExplorer, OwnBacktest } from "@/components/projects/covid-explorer"
import { ProjectPage } from "@/components/projects/project-page"
import { CopyBlock } from "@/components/site/copy-block"
import { MODEL_LABELS, covid, weekLabel } from "@/lib/covid/backtest"

export const metadata: Metadata = {
  title: "Forecasting COVID-19 cases in Ghana | Benedict Frimpong Boateng",
  description:
    "Stand in a week since 2022, see what each model forecast for Ghana's COVID-19 cases, and compare it with what was reported. Data, code and tests included.",
}

const REPO = "https://github.com/Davinchigh/Time-Series-Analysis-of-COVID-19-Cases-Using-Holt-Winters-and-Autoregressive-Models-For-Ghana-"
const FILES = `${REPO}/blob/main`

const commands = (activate: string, python: string) => `git clone ${REPO}.git covid-ghana
cd covid-ghana
${python} -m venv .venv
${activate}
pip install -r requirements.txt
python -m pytest
python -m src.run`

const sources = [
  {
    title: "the data",
    links: [
      { label: "ghana's daily file from WHO", href: `${FILES}/data/who_ghana_daily.csv` },
      { label: "what each column means, and its gaps", href: `${FILES}/data/README.md` },
      { label: "the WHO dashboard it came from", href: "https://data.who.int/dashboards/covid19/data" },
    ],
  },
  {
    title: "the results",
    links: [
      { label: "error and coverage for every model", href: `${FILES}/results/metrics.csv` },
      { label: `all ${covid.folds} forecasts, week by week`, href: `${FILES}/results/cv_forecasts.csv` },
      { label: "the latest four-week forecast", href: `${FILES}/results/final_forecast_28d.csv` },
    ],
  },
  {
    title: "the code",
    links: [
      { label: "the models", href: `${FILES}/src/models.py` },
      { label: "the tests", href: `${FILES}/tests/test_pipeline.py` },
      { label: "test runs on github actions", href: `${REPO}/actions` },
    ],
  },
]

export default function CovidPage() {
  const naive = covid.models[0].metrics.all.mae
  const best = covid.models.reduce((b, m) => (m.metrics.all.mae < b.metrics.all.mae ? m : b))
  const gain = Math.round(((naive - best.metrics.all.mae) / naive) * 100)
  const level = covid.stationarity[0]

  const method: [string, string][] = [
    [
      "weekly, not daily",
      "WHO's file leaves most later days blank, then the cases arrive in a lump. adding them up into weeks that end on sunday removes that pattern and keeps the total unchanged.",
    ],
    ["a log scale", "the models are fitted on log(1 + cases), so one large wave doesn't drown out everything else. forecasts are turned back into cases and never go below zero."],
    [
      "stationarity tests",
      `the log series is not stationary: ADF can't reject a unit root (p = ${level.ADF_p.toFixed(2)}) and KPSS rejects stationarity. the change from week to week passes both tests.`,
    ],
    ["no peeking", `${covid.folds} forecasts. each was fitted only on the weeks before it, then scored on the next ${covid.horizon}.`],
    ["what it can't do", "it sees reported cases and nothing else. testing levels, variants and vaccination aren't in the data, so it can't see a wave before the numbers start to move."],
  ]

  return (
    <ProjectPage
      eyebrow="final year project, university of ghana"
      title="four weeks ahead"
      intro="how far ahead could you have seen ghana's covid-19 waves coming? pick a week, see a forecast made only from the data before it, then see what was reported."
      code={REPO}
    >
      <CovidExplorer />

      <section className="mt-24" aria-labelledby="verdict">
        <h2 id="verdict" className="max-w-3xl text-balance text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
          the best model&apos;s average miss was {gain}% smaller than &ldquo;same as last week&rdquo;
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          that is close to a tie. on squared error the two are level ({best.metrics.all.rmse} against {covid.models[0].metrics.all.rmse}), and on percentage error the baseline is ahead ({covid.models[0].metrics.all.mape}% against {best.metrics.all.mape}%). ghana&apos;s cases came in a few steep waves and have been close to zero since 2023, so trends and yearly seasons
          had little to hold on to. adding a trend made the 2022 forecasts far worse.
        </p>
        <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Model comparison table">
          <table className="w-full min-w-[42rem] text-left tabular-nums">
            <caption className="pb-3 text-left text-sm text-subtle">average miss, in cases a week, over {covid.folds} forecasts. lower is better.</caption>
            <thead className="text-sm text-subtle">
              <tr className="border-y align-bottom">
                {["model", "all weeks", "2022", "2023 onwards", "weeks inside the 95% range"].map((h, i) => (
                  <th key={h} scope="col" className={`py-3 font-normal ${i ? "pl-4 text-right" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {covid.models.map((m, i) => (
                <tr key={m.name} className={`border-b ${m === best ? "text-foreground" : "text-muted-foreground"}`}>
                  <th scope="row" className="py-3.5 font-normal">
                    {MODEL_LABELS[i]}
                    {i === 0 && ", the baseline"}
                    {m === best && <span className="text-route">, lowest</span>}
                  </th>
                  <td className="py-3.5 pl-4 text-right">{m.metrics.all.mae.toFixed(1)}</td>
                  <td className="py-3.5 pl-4 text-right">{m.metrics.wave.mae.toLocaleString("en-GB", { minimumFractionDigits: 1 })}</td>
                  <td className="py-3.5 pl-4 text-right">{m.metrics.post.mae.toFixed(1)}</td>
                  <td className="py-3.5 pl-4 text-right">{m.metrics.all.coverage.toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-24" aria-labelledby="own">
        <h2 id="own" className="text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
          run your own back-test
        </h2>
        <div className="mt-8">
          <OwnBacktest />
        </div>
      </section>

      <section className="mt-24" aria-labelledby="method">
        <h2 id="method" className="text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
          how it was done
        </h2>
        <dl className="mt-8 divide-y border-y">
          {method.map(([term, text]) => (
            <div key={term} className="grid gap-1 py-5 sm:grid-cols-[13rem_minmax(0,40rem)] sm:gap-8">
              <dt>{term}</dt>
              <dd className="leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24" aria-labelledby="take">
        <h2 id="take" className="text-3xl sm:text-[2.6rem] sm:leading-[1.05]">
          take it and check it
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          every number above comes from files you can open. with python 3.11 installed, these commands run the tests, then rebuild every result and chart. add --download to the last one for fresh WHO data.
        </p>
        <div className="mt-6">
          <CopyBlock
            label="Commands to run the project"
            versions={[
              { name: "windows", text: commands(".venv\\Scripts\\activate", "py -3.11") },
              { name: "macos or linux", text: commands("source .venv/bin/activate", "python3.11") },
            ]}
          />
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {sources.map((s) => (
            <div key={s.title}>
              <h3 className="text-lg">{s.title}</h3>
              <ul className="mt-1">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center text-[15px] text-muted-foreground hover:text-foreground">
                      <span>
                        {l.label} <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-subtle">
          data: WHO COVID-19 Dashboard, weeks ending {weekLabel(0)} to {weekLabel(covid.weekly.length - 1)}, downloaded 2 december 2026. i rebuilt the pipeline in december
          2026 with help from ai coding assistants, and this page shows its results at commit{" "}
          <a className="link" href={`${REPO}/tree/${covid.commit}`} target="_blank" rel="noopener noreferrer">
            {covid.commit.slice(0, 7)}
          </a>
          .
        </p>
      </section>
    </ProjectPage>
  )
}
