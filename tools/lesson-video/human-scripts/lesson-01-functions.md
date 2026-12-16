# Lesson 1 — Functions, Intercepts & Translations
### Two-column AV script for recording · Desmos Guide for Digital SAT Math

---

## The spine

| | |
|---|---|
| **One job** | A student finishes able to read any intercept off a graph by clicking it, and to handle `g(x) = f(x−h) + k` without expanding anything by hand. |
| **Audience** | A student who can already use Desmos as a four-function calculator and has never clicked a curve. |
| **Format** | Screen recording, 16:9, voice over screen. No face needed. |
| **Runtime target** | ~7 minutes. Measured below. |
| **Beat outline** | Hook → what clicking does → intercepts → the vocabulary decode → evaluating f(a) → the translation rule → worked SAT question → traps → by-hand backup → close |

**The one thing to protect in the edit:** the click. Everything else is talk; the moment the grey dots appear is the moment the lesson lands. Don't rush it and don't talk over it.

---

## Before you hit record

- [ ] Open `desmos-guide.html`, go to **Lesson 1**, open the **Calculator** panel.
- [ ] Browser at **1280×720** or **1920×1080**. Nothing else on screen — no tabs bar clutter, no notifications.
- [ ] Desmos panel wide enough that the expression list sits **beside** the graph, not under it (drag the handle until it does).
- [ ] Calculator **empty**. Press *Clear* between takes.
- [ ] **Radians/Degrees** doesn't matter this lesson — ignore it.
- [ ] Mic test: record 10 seconds, listen back for room echo and keyboard noise. A loud mechanical keyboard will fight the narration — type softly or move the mic.
- [ ] Decide now: are you typing live, or pasting? **Type live.** The point of the lesson is the keystrokes.

**Buffer takes:** do the hook three times before moving on. It's the beat you'll most want options for in the edit.

---

## The script

Tags: **[VO]** = say this · **[SCREEN]** = what the viewer sees · **[KEYS]** = exactly what you type · **[BEAT]** = silence, let it land.

---

### 1 · Hook — 0:00–0:22

| Audio | Visual |
|---|---|
| **[VO]** "Here's a question that looks like it needs algebra. *f of x equals x squared minus six x plus nine.* Find the x-intercept and the y-intercept, and add them together."<br><br>"Most students factor it. That works. It also takes about ninety seconds, and there are two places to slip."<br><br>"I'm going to do it in about eight seconds, without factoring anything. And then I'll show you why this same trick handles the hardest function question on the test." | **[SCREEN]** Start on the Lesson 1 page, calculator panel open and **empty**.<br><br>On "find the x-intercept", highlight the question text on the left with the cursor — a slow drag-select, not a jitter.<br><br>**[BEAT]** half a second of silence before "about eight seconds." |

> **Direction:** don't smile through the hook. Flat and matter-of-fact lands better than enthusiastic here — you're making a claim you're about to prove.

---

### 2 · What clicking actually does — 0:22–0:55

| Audio | Visual |
|---|---|
| **[VO]** "One thing first, because everything in this lesson comes from it."<br><br>"When you type a function into Desmos and then **click on the curve**, Desmos puts a grey dot at every point that matters: every x-intercept, every y-intercept, every maximum, every minimum, and every place it crosses another graph."<br><br>"Click one of those dots and it tells you the exact coordinates."<br><br>"That's it. That's the whole skill. The rest of this lesson is knowing which dot the question is asking for." | **[SCREEN]** Calculator still empty — you're talking to an empty panel on purpose.<br><br>**[ACTION]** As you say "every x-intercept… maximum… minimum", point the cursor at the empty graph where those would be. Gesturing at nothing is fine; it primes the eye. |

---

### 3 · Intercepts, for real — 0:55–2:25

| Audio | Visual |
|---|---|
| **[VO]** "So. Type the function."<br><br>"And type it in **function notation** — *f of x equals* — not just *y equals*. It costs you three keystrokes and it buys you the ability to evaluate it later. I'll show you that in a minute." | **[KEYS]** `f(x)=x^2-6x+9`<br><br>⚠️ After `x^2`, press **→ (right arrow)** to come down out of the exponent. If you forget, you'll type `x^(2-6x+9)` and the graph will be wrong. **Leave this mistake in if you make it** — then fix it on camera. It's the single most common Desmos error and showing the fix is worth more than a clean take. |
| **[VO]** "Now watch. I click the curve."<br><br>**[BEAT — 1 full second of silence]**<br><br>"There they are." | **[ACTION]** Move the cursor **slowly** to a plain point on the curve and click once.<br><br>**[SCREEN]** Grey dots appear.<br><br>**[BEAT]** Say nothing for a beat. Let the viewer see it. |
| **[VO]** "Click the dot on the x-axis — the exact coordinates come up. **Three, zero.** That's the x-intercept."<br><br>"Click the one on the y-axis. **Zero, nine.** That's the y-intercept."<br><br>"The question wanted a plus b. Three plus nine. **Twelve.** Done — and I never factored anything." | **[ACTION]** Click the dot at (3, 0). Pause on the label.<br><br>Click the dot at (0, 9). Pause on the label.<br><br>**[SCREEN]** Both labels visible at once if possible — frame so neither is cut off. |

> **Direction:** the two clicks are the money shot of the video. Move the cursor at about half the speed that feels natural to you. On a screen recording, normal mouse speed reads as frantic.

---

### 4 · The vocabulary decode — 2:25–3:15

| Audio | Visual |
|---|---|
| **[VO]** "Now, the test almost never says 'x-intercept'. It says something else that means the same thing. So here's the decode."<br><br>"**Zero of the function. Root. Solution of f of x equals zero. Where the graph crosses the x-axis.** Those are four ways of saying *the same dot*. The x-intercept."<br><br>"And the **y-intercept** has a shortcut: it is always **f of zero**. For a polynomial, that's just the constant on the end. In our function the constant was nine — and sure enough, the y-intercept was nine."<br><br>"One more. When a question says **f of a equals b**, it's telling you the point **(a, b)** is on the graph. That's all it means." | **[SCREEN]** Scroll the lesson page down to the **"Vocabulary that maps to clicks"** table and let it sit on screen while you talk.<br><br>**[ACTION]** Cursor-underline each phrase as you say it — *zero*, *root*, *solution of f(x)=0*.<br><br>On "the constant was nine", scroll back up briefly and point at the `+9` in the typed expression. |

---

### 5 · Evaluating — 3:15–3:50

| Audio | Visual |
|---|---|
| **[VO]** "Here's the payoff for typing *f of x* instead of *y*."<br><br>"Suppose the question asks for **f of four**. On a new line, just… type it."<br><br>"**One.** Desmos evaluates it for you. No substituting, no arithmetic, nothing to slip on."<br><br>"If you'd typed *y equals*, you couldn't do that. Three keystrokes." | **[KEYS]** On a new line: `f(4)`<br><br>**[SCREEN]** Desmos prints `= 1` under it. Pause on it.<br><br>**[ACTION]** Point the cursor at the `= 1`. |

---

### 6 · Translations — the rule — 3:50–4:50

| Audio | Visual |
|---|---|
| **[VO]** "Second half. Translations — and this is where Desmos saves you the most time on the whole test."<br><br>"A question gives you a function f, then defines a new one: **g of x equals f of x minus four, minus three**. And then asks something about g."<br><br>"The slow way is to expand it. The fast way is: you don't have to. Desmos lets you define a function **in terms of another function**."<br><br>"Watch — I'll define f, then define g out of f, and Desmos just draws it."<br><br>"One rule you do have to remember, because it's backwards. **Inside** the bracket, the shift is the **opposite** of the sign you see. *x minus four* moves the graph **right** four. Not left. Right."<br><br>"**Outside** the bracket, it behaves itself — minus three means down three." | **[ACTION]** Press **Clear** first.<br><br>**[KEYS]** `f(x)=0.5x+1`<br><br>**[KEYS]** `g(x)=f(x-4)-3`<br><br>**[SCREEN]** Two lines appear. Pause so the viewer sees that you never wrote out `0.5x-4`.<br><br>**[ACTION]** On "opposite of the sign you see", trace the `x-4` on screen with the cursor, then sweep the cursor **right** along the graph. Make the direction physical. |

> **Direction:** say "Not left. **Right.**" with a real pause between them. This is the error that costs the most marks in this topic and the pause is doing work.

---

### 7 · A real SAT question — 4:50–6:05

| Audio | Visual |
|---|---|
| **[VO]** "Let's do a real one, at test difficulty."<br><br>"*The line f passes through negative two, zero and zero, one. g of x equals f of x minus four, minus three. The graph of g, with the x and y axes, encloses a triangle. What is its area?*"<br><br>"Choices: twelve, sixteen, eighteen, thirty-two."<br><br>**[BEAT — 2 seconds]**<br><br>"First: I need f. It's a line through two points, so I can just… type the two points, and fit a line through them. Or — faster — the y-intercept is one and the slope is a half, so f of x is **0.5x plus 1**."<br><br>"Now define g from it. Same as before."<br><br>"Click the x-intercept: **eight, zero**. Click the y-intercept: **zero, negative four**."<br><br>"So the triangle has legs of **eight** and **four**. Half times eight times four — **sixteen**. Answer **B**."<br><br>"Notice what I never did. I never expanded f of x minus four minus three." | **[SCREEN]** Show the question on the lesson page, or on a clean card.<br><br>**[BEAT]** Genuinely leave 2 seconds for the viewer to try it.<br><br>**[ACTION]** Clear. Then:<br>**[KEYS]** `f(x)=0.5x+1`<br>**[KEYS]** `g(x)=f(x-4)-3`<br><br>**[ACTION]** Click g's line, then click the dot at (8, 0), then the dot at (0, −4).<br><br>**[ACTION]** On "legs of eight and four", trace the two legs of the triangle on the graph with the cursor. |

> **Feasibility note:** the triangle isn't drawn by Desmos — you're tracing it with the cursor. If you want it shaded, add `0 ≤ y ≤ 0.5x - 4` as an extra line, but that's an optional flourish and it costs you about fifteen seconds of screen time.

---

### 8 · The traps — 6:05–6:50

| Audio | Visual |
|---|---|
| **[VO]** "Three traps, and then you're done."<br><br>"**One.** A shift left or right changes the x-intercepts, but it does **not** change the maximum or minimum **value**. Only up-and-down shifts change that. If a question asks for the minimum *value* of g, it wants a **y**-coordinate."<br><br>"**Two.** If the graph runs off the screen, zoom out or hit the **zoom-fit** button — the little house. An intercept you can't see is an intercept you'll forget to count."<br><br>"**Three.** Read which coordinate it wants. Half the marks lost on this topic are students who found the right dot and then reported the x when the question asked for the y." | **[SCREEN]** Scroll to the **Traps** box on the lesson page.<br><br>**[ACTION]** For trap two, deliberately zoom in until the intercepts leave the screen, then press the **zoom-fit / home** button and let them snap back. Demonstrate it, don't just mention it. |

---

### 9 · By-hand backup and close — 6:50–7:20

| Audio | Visual |
|---|---|
| **[VO]** "If the calculator ever fails you: x-intercepts, set f of x equal to zero and solve. y-intercept, compute f of zero. And for a shift, every point **(a, b)** moves to **(a plus h, b plus k)**."<br><br>"That's lesson one. There are five practice questions underneath this video — do them now, while the clicking is fresh, not tomorrow."<br><br>"Lesson two is maximums, minimums and vertex form, and it's the same skill: click the dot, read the answer." | **[SCREEN]** Scroll to the **By-hand backup** line, then down to the practice questions so the viewer sees them.<br><br>**[SCREEN]** End card: lesson title + "5 practice questions below". Hold 2 seconds. |

---

## Exact keystrokes — print this and keep it next to you

| # | Type | Watch out |
|---|---|---|
| 1 | `f(x)=x^2-6x+9` | **→** after `x^2` to leave the exponent |
| 2 | *(click the curve, then click each grey dot)* | Click the **curve** first — a dot won't label itself until its curve is selected |
| 3 | `f(4)` | New line. Prints `= 1` |
| 4 | **Clear** | |
| 5 | `f(x)=0.5x+1` | |
| 6 | `g(x)=f(x-4)-3` | Type `f(` and Desmos offers `f` — accept it |
| 7 | *(click g, then the dots at (8,0) and (0,−4))* | |

**Answers you will say out loud, so they're right:** (3, 0) · (0, 9) · sum **12** · f(4) = **1** · g(x) = 0.5x − 4 · intercepts (8, 0) and (0, −4) · area **16** · answer **B**.

---

## Shot list, regrouped by setup

Only two setups, so batching is easy — and worth doing if you're filming several lessons in a sitting.

| Setup | Shots | Note |
|---|---|---|
| **A — Clean calculator, narration over typing** | 1, 3, 5, 6, 7 | All the typing beats. Do every take in this setup before switching. |
| **B — Lesson page, scrolling + pointing** | 2, 4, 8, 9 | Vocabulary table, traps box, by-hand line, practice questions. |

If you record lessons 2 and 3 the same day, do **all** of every lesson's Setup A first, then all of Setup B. Label the files `L01-s03-take2` and so on — the editor (you, in three days) will thank you.

---

## Runtime math — the honest number

Narration is **913 words** (counted, not estimated).

| Pace | Runtime |
|---|---|
| 130 wpm (deliberate, teaching) | **7:01** |
| 140 wpm (natural) | **6:31** |
| 150 wpm (brisk) | **6:05** |

Plus roughly **35 seconds** of deliberate silence — the beats, the 2-second think-pause, the pause on each
click. So realistically **6:40–7:36**, which lands on the 7-minute target.

**Still do a table read with a stopwatch**, because your pace is not my arithmetic. If it runs long, cut in
this order:

1. **Section 5 (evaluating f(4))** — 35 seconds. It's a nice-to-have, not the spine.
2. **Trap three** — it repeats a point trap one already made.
3. **The optional shaded triangle** in section 7, if you were going to do it.

Do **not** cut section 3 or section 6. Those are the lesson.

---

## Honesty pass

- Every answer in this script was checked: (3,0), (0,9), f(4)=1, and the triangle area of 16 for `g(x)=0.5x−4` with legs 8 and 4.
- The two questions used are from the guide's own Lesson 1 set, so the video and the practice questions underneath it agree with each other.
- The ninety-seconds-versus-eight-seconds claim in the hook is a comparison you should be comfortable defending on camera. If factoring `x²−6x+9` takes *you* twenty seconds, say twenty — don't inflate it.
- Nothing here is scripted as spontaneous. If you fumble the `x^2` arrow key and decide to keep it, that's genuinely useful and genuinely happened; don't stage a fumble that didn't.

---

## What I can't do from here

I can't judge a take, hear your delivery, or tell you whether the pacing works — that's yours. If you record it and the script fights you in a particular section, tell me which one and I'll rewrite that section rather than the whole thing.
