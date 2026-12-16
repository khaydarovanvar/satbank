# Lesson video recorder

Generates the Desmos Guide lesson videos by driving the **real** `desmos-guide.html`
page and the **real** Desmos calculator in a headless browser, and recording the
result. Nothing on screen is a mock-up: the expression list, the grey intercept
dots, the sliders and the regression output are the live calculator.

Finished videos live in [`../../videos/`](../../videos).

## What a video looks like

Title card → progress bar along the top → one caption per beat, with key numbers
highlighted → end card pointing at the lesson's practice questions. A cursor is
drawn in, because browser recording captures no pointer; it moves and pulses on
each click.

There is **no narration** — captions only.

## Requirements

- Node with `playwright` and a Chromium it can launch
- `ffmpeg`
- the site served over HTTP (a `file://` page will not do)

## Recording

Serve the repo root, then record and build:

```bash
python3 -m http.server 8792
```

```bash
cd tools/lesson-video && node record.js regression http://localhost:8792/desmos-guide.html
```

```bash
cd tools/lesson-video && ./build.sh regression 03 regression
```

`record.js` writes the raw WebM plus a `meta.json` holding `trim` — the number of
seconds of set-up (page load, calculator boot) that precede the title card.
`build.sh` reads it and cuts that head off while transcoding to H.264 MP4, so the
viewer never sees the page loading.

Arguments to `build.sh` are `<lessonId> <NN> <slug>`, producing
`out/lesson-<NN>-<slug>.mp4`.

## Writing a lesson

Each lesson is one JSON file in `scripts/`. The words and the Desmos
choreography are data, so a caption can be rewritten without touching code.

```json
{
  "id": "systems", "num": 4,
  "title": "Systems of Equations",
  "subtitle": "The Desmos Guide for Digital SAT Math",
  "beats": [
    { "cap": "A system's solution is <b>where the graphs cross</b>.", "hold": 3200 },
    { "cap": "Type each equation as given.",
      "acts": [ { "kind": "type", "id": "a", "latex": "y=2x-5" } ], "hold": 1200 }
  ],
  "outro": "Lesson 4 complete · 5 practice questions in the guide"
}
```

`cap` is the caption (HTML; `<b>` renders green). `hold` is how long the beat
sits on screen after its actions finish, in milliseconds. `acts` run in order.

### Act kinds

| `kind` | does | fields |
|---|---|---|
| `clear` | empties the calculator | `wait` |
| `type` | reveals latex a character at a time, so it reads as typing | `id`, `latex`, `speed` |
| `set` | puts an expression in at once | `expr`, `wait` |
| `bounds` | sets the visible window | `bounds` `{left,right,top,bottom}` |
| `clickMath` | moves the cursor to a **math** coordinate and clicks | `x`, `y`, `settle` |
| `table` | fills a table row by row | `id`, `xs`, `ys`, `speed` |
| `slider` | walks a slider value so the graph responds | `id`, `latex`, `name`, `from`, `to`, `steps`, `speed` |

### Two things that will bite you

**Labels need two clicks.** Desmos only prints a point's coordinates once its
curve is selected. Click a plain point on the curve first, then the feature:

```json
"acts": [ { "kind": "clickMath", "x": 1, "y": 53, "settle": 700 },
          { "kind": "clickMath", "x": 2, "y": 69, "settle": 1500 } ]
```

**`slider` defines its own variable.** It writes `name = value` into an
expression with id `sl_<name>`. Don't also define that variable yourself or
Desmos sees it twice and errors.

**`type` is literal latex**, revealed one character at a time, so anything with a
latex command (`\operatorname{abs}`, `\sqrt`) looks like garbage mid-reveal. Use
`set` for those.

## Status

| # | lesson | script | video |
|---|---|---|---|
| 1 | Functions, Intercepts & Translations | yes | yes |
| 2 | Max, Min & Vertex Form | yes | yes |
| 3 | Regression Through Points | yes | yes |
| 4 | Systems of Equations | yes | yes |
| 5 | Single-Variable Equations | yes | — |
| 6 | One, None or Infinitely Many | yes | — |
| 7 | Solving With a Constant | yes | — |
| 8 | Points in Terms of r | yes | — |
| 9–16 | | — | — |

Scripts 5–8 are written and untested: they have never been through a recording
run, so expect to fix a coordinate or two on the first pass.
