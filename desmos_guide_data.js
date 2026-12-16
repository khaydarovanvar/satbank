/* Desmos Guide data: lesson worked examples, lesson practice, and the 27-question quiz.
   Generated from the Desmos guide source + new items. */
window.DG_LESSONS = {
"functions": {
"ex": [
{
"text": "The line \\(f\\) passes through \\((-2,0)\\) and \\((0,1)\\). \\(g(x)=f(x-4)-3\\). The graph of \\(g\\) with the x‑ and y‑axes encloses a triangle. What is its area?",
"steps": [
"From the two points, \\(f(x)=\\tfrac12x+1\\). Type <code>f(x)=0.5x+1</code> then <code>g(x)=f(x-4)-3</code> (Desmos draws \\(g(x)=\\tfrac12x-4\\)).",
"Click \\(g\\)'s intercepts: \\((8,0)\\) and \\((0,-4)\\) — the legs are 8 and 4.",
"Area \\(=\\tfrac12\\cdot8\\cdot4=16\\)."
],
"ansText": "B) 16",
"tag": "Example",
"choices": [
"12",
"16",
"18",
"32"
],
"ansIdx": 1
},
{
"text": "\\(f(x)=x^2-6x+9\\). Its graph has x‑intercept \\((a,0)\\) and y‑intercept \\((0,b)\\). Find \\(a+b\\).",
"steps": [
"Type <code>f(x)=x^2-6x+9</code>.",
"Click the curve: x-intercept \\((3,0)\\Rightarrow a=3\\); y-intercept \\((0,9)\\Rightarrow b=9\\).",
"\\(a+b=3+9=12\\)."
],
"ansText": "C) 12",
"tag": "Example",
"choices": [
"6",
"9",
"12",
"15"
],
"ansIdx": 2
}
],
"pr": [
{
"text": "The function \\(f\\) is defined by \\(f(x)=2x^2+bx+5\\), and \\(f(1)=-1\\). If \\(g(x)=f(x+2)-3\\), what is the minimum value of \\(g\\)?",
"steps": [
"Type <code>f(x)=2x^2+bx+5</code> and add a slider for \\(b\\).",
"Type <code>f(1)</code> on a new line and drag the \\(b\\) slider until it reads \\(-1\\) (at \\(b=-8\\)).",
"Type <code>g(x)=f(x+2)-3</code> and click the bottom of its parabola → the minimum point is \\((0,-6)\\).",
"The minimum value is the y-coordinate, \\(-6\\). <i>(The left-shift doesn't change the min value; only the \\(-3\\) lowers it.)</i>"
],
"ansText": "−6",
"tag": "Hard",
"ans": -6.0
},
{
"text": "In the xy‑plane, \\(f(x)=(x-a)(x-6)(x+2)\\) passes through \\((0,48)\\). What is the sum of the three x‑intercepts?",
"steps": [
"Type <code>f(x)=(x-a)(x-6)(x+2)</code> and add a slider for \\(a\\).",
"Type <code>f(0)</code> and slide \\(a\\) until it reads 48 (at \\(a=4\\)).",
"Click the three x-intercepts \\((4,0),(6,0),(-2,0)\\); sum \\(=4+6-2=8\\)."
],
"ansText": "8",
"tag": "Hard",
"ans": 8.0
},
{
"text": "\\(f(x)=|x-5|+|x+3|\\). For how many values of \\(x\\) does \\(f(x)=10\\)?",
"steps": [
"Type <code>y=abs(x-5)+abs(x+3)</code> and <code>y=10</code>.",
"The graph is flat at 8 between \\(-3\\) and \\(5\\), then rises on both sides; the line \\(y=10\\) cuts the two arms at \\((-4,10)\\) and \\((6,10)\\).",
"Two intersections."
],
"ansText": "C) Two",
"tag": "Hard",
"choices": [
"Zero",
"One",
"Two",
"Three"
],
"ansIdx": 2
}
]
},
"vertex": {
"ex": [
{
"text": "A ball is thrown upward. Its height, in feet, \\(t\\) seconds after it is thrown is \\(h(t)=-16t^2+64t+5\\). What is the maximum height of the ball, in feet?",
"steps": [
"Type <code>y=-16x^2+64x+5</code> (Desmos always uses \\(x\\) for the input).",
"The parabola is off-screen — click the zoom-fit (house) icon or zoom out until you see the top.",
"Click the highest point. Desmos labels it \\((2,\\,69)\\): after 2 seconds the ball is 69 feet high.",
"The question asks for the height, so the answer is the <b>y</b>-coordinate."
],
"ans": 69,
"ansText": "69",
"tag": "Example"
},
{
"text": "The function \\(f\\) is defined by \\(f(x)=x^2-6x+13\\). Which of the following equivalent forms of \\(f(x)\\) displays the minimum value of \\(f\\) as a constant or coefficient?",
"choices": [
"\\(f(x)=(x-3)^2+4\\)",
"\\(f(x)=(x+3)^2+4\\)",
"\\(f(x)=x(x-6)+13\\)",
"\\(f(x)=(x-3)^2+13\\)"
],
"ansIdx": 0,
"steps": [
"Type <code>y=x^2-6x+13</code> and click the lowest point → \\((3,4)\\).",
"Vertex form is \\(a(x-h)^2+k\\) with vertex \\((h,k)\\), so it is \\((x-3)^2+4\\); the minimum value 4 is the constant.",
"Check: type <code>y=(x-3)^2+4</code> — it lands exactly on top of the original. C is equivalent too, but it doesn’t show the minimum."
],
"ansText": "A) \\(f(x)=(x-3)^2+4\\)",
"tag": "Example"
}
],
"pr": [
{
"text": "The function \\(f(x)=-2x^2+12x+c\\), where \\(c\\) is a constant, has a maximum value of 25. What is the value of \\(c\\)?",
"steps": [
"Type <code>y=-2x^2+12x+c</code> and add a slider for \\(c\\).",
"Click the top of the parabola so its coordinates stay visible; drag \\(c\\) until the vertex reads \\((3,25)\\).",
"That happens at \\(c=7\\). <i>(By hand: vertex at \\(x=-\\tfrac{12}{2(-2)}=3\\); \\(-18+36+c=25\\).)</i>"
],
"ans": 7,
"ansText": "7",
"tag": "Hard"
},
{
"text": "The graph of \\(y=x^2+bx+21\\), where \\(b\\) is a constant, is symmetric about the line \\(x=5\\). What is the minimum value of \\(y\\)?",
"steps": [
"Type <code>y=x^2+bx+21</code> with a slider \\(b\\) and the line <code>x=5</code>.",
"Slide \\(b\\) until the vertex sits on \\(x=5\\) — at \\(b=-10\\).",
"Click the vertex → \\((5,-4)\\). The minimum value is \\(-4\\). <i>(\\(-\\tfrac{b}{2}=5\\Rightarrow b=-10\\); \\(25-50+21=-4\\).)</i>"
],
"ans": -4,
"ansText": "−4",
"tag": "Hard"
},
{
"text": "A quadratic function \\(f\\) satisfies \\(f(1)=f(9)=0\\), and the maximum value of \\(f\\) is 32. What is the value of \\(f(3)\\)?",
"steps": [
"The zeros are 1 and 9, so type <code>f(x)=a(x-1)(x-9)</code> with a slider \\(a\\).",
"The vertex is halfway between the zeros, at \\(x=5\\). Type <code>f(5)</code> and slide \\(a\\) until it reads 32 → \\(a=-2\\).",
"Type <code>f(3)</code> → 24."
],
"ans": 24,
"ansText": "24",
"tag": "Hard"
}
]
},
"regression": {
"ex": [
{
"text": "The graph of the linear function \\(f\\) contains \\((2,5)\\) and \\((4,11)\\). Which equation defines \\(f\\)?",
"steps": [
"Click an empty line and type the word <code>table</code>; a two-column table with headers \\(x_1\\) and \\(y_1\\) appears.",
"Enter the points — first row <code>2</code>, <code>5</code>; second row <code>4</code>, <code>11</code>.",
"On a new line type the linear fit: <code>y_1 ~ m x_1 + b</code> (the <code>~</code> is the tilde key above Tab).",
"Desmos shows REGRESSION PARAMETERS: \\(m=3\\), \\(b=-1\\).",
"So \\(f(x)=3x-1\\)."
],
"ansText": "C) \\(f(x)=3x-1\\)",
"tag": "Example",
"choices": [
"\\(f(x)=3x+1\\)",
"\\(f(x)=3x+5\\)",
"\\(f(x)=3x-1\\)",
"\\(f(x)=6x-7\\)"
],
"ansIdx": 2
},
{
"text": "Which quadratic passes through \\((2,2)\\), \\((3,4)\\), and \\((4,2)\\)?",
"steps": [
"Type <code>table</code> and enter the three points \\((2,2),(3,4),(4,2)\\).",
"On a new line fit a quadratic: <code>y_1 ~ a x_1^2 + b x_1 + c</code>.",
"Desmos returns \\(a=-2,\\;b=12,\\;c=-14\\) with \\(R^2=1\\) (a perfect fit).",
"The quadratic is \\(y=-2x^2+12x-14\\)."
],
"ansText": "\\(y=-2x^2+12x-14\\)",
"tag": "Example"
},
{
"text": "The graph of the linear function \\(f\\) contains the points \\((3,4)\\) and \\((7,16)\\). Which equation defines \\(f\\)?",
"steps": [
"Type <code>table</code> and enter the points \\((3,4)\\) and \\((7,16)\\).",
"On a new line add a linear regression: <code>y_1 ~ m x_1 + b</code>.",
"Desmos returns \\(m=3,\\; b=-5\\), so \\(f(x)=3x-5\\)."
],
"ansText": "C) \\(f(x)=3x-5\\)",
"tag": "Example",
"choices": [
"\\(f(x)=3x+1\\)",
"\\(f(x)=4x-8\\)",
"\\(f(x)=3x-5\\)",
"\\(f(x)=3x+9\\)"
],
"ansIdx": 2
}
],
"pr": [
{
"text": "A quadratic function \\(f\\) passes through \\((-2,0),(1,-9),(5,7)\\). What is \\(f(0)\\)?",
"steps": [
"Type <code>table</code> and enter the three points.",
"Fit <code>y_1 ~ a x_1^2 + b x_1 + c</code> → \\(a=1,\\;b=-2,\\;c=-8\\).",
"\\(f(0)\\) is the constant \\(c=-8\\) (or define \\(f\\) and type <code>f(0)</code>)."
],
"ansText": "−8",
"tag": "Hard",
"ans": -8.0
},
{
"text": "An exponential function \\(g(x)=ab^{x}\\) satisfies \\(g(2)=18\\) and \\(g(5)=486\\). What is \\(g(4)\\)?",
"steps": [
"Type <code>table</code>; enter \\((2,18)\\) and \\((5,486)\\).",
"Fit the exponential form <code>y_1 ~ a*b^(x_1)</code> → \\(a=2,\\;b=3\\).",
"Type <code>2*3^4</code> → 162."
],
"ansText": "162",
"tag": "Hard",
"ans": 162.0
},
{
"text": "A cubic function \\(f\\) has zeros at \\(-3,1,4\\) and \\(f(2)=-20\\). What is \\(f(0)\\)?",
"steps": [
"Type <code>f(x)=a(x+3)(x-1)(x-4)</code> and add a slider for \\(a\\).",
"Type <code>f(2)</code> and slide \\(a\\) until it reads \\(-20\\) (at \\(a=2\\)).",
"Type <code>f(0)</code> → 24."
],
"ansText": "24",
"tag": "Hard",
"ans": 24.0
}
]
},
"systems": {
"ex": [
{
"text": "The solution to \\(x+2y=5,\\; y=-x+4\\) is \\((x,y)\\). What is \\(x+y\\)?",
"steps": [
"Type each equation on its own line: <code>x+2y=5</code> then <code>y=-x+4</code>.",
"Click the point where the two lines cross — Desmos labels it \\((3,1)\\).",
"\\(x+y=3+1=4\\)."
],
"ansText": "4",
"tag": "Example",
"ans": 4.0
},
{
"text": "The solution to \\(y=2x-5,\\; y=-x+7\\) is \\((x,y)\\). What is \\(x+y\\)?",
"steps": [
"Type both lines; click the intersection → \\((4,3)\\).",
"\\(x+y=4+3=7\\)."
],
"ansText": "7",
"tag": "Example",
"ans": 7.0
},
{
"text": "\\(f(x)=(x+2)(x-1)(x-5)\\). For how many values of \\(x\\) does \\(f(x)=-10\\)?",
"steps": [
"Type <code>y=(x+2)(x-1)(x-5)</code> and <code>y=-10</code>.",
"Count the intersection dots. The cubic rises to a local max ≈ 12.6, drops to a local min ≈ −20.7, then rises again.",
"The line \\(y=-10\\) sits between those levels, so it crosses the curve three times."
],
"ansText": "C) Three",
"tag": "Example",
"choices": [
"One",
"Two",
"Three",
"Four"
],
"ansIdx": 2
}
],
"pr": [
{
"text": "The system \\(y=x^2-4x+1\\) and \\(y=2x-2\\) has two solutions. What is the sum of their y‑coordinates?",
"steps": [
"Type <code>y=x^2-4x+1</code> and <code>y=2x-2</code>.",
"Click both intersection points and add their y-values → sum \\(=8\\).",
"<i>Faster: \\(x^2-6x+3=0\\Rightarrow x_1+x_2=6\\); on \\(y=2x-2\\) the y-sum is \\(2(6)-4=8\\).</i>"
],
"ansText": "8",
"tag": "Hard",
"ans": 8.0
},
{
"text": "A line passes through the intersection of \\(y=3x-1\\) and \\(y=-2x+9\\), and also through \\((0,7)\\). What is its slope?",
"steps": [
"Type <code>y=3x-1</code> and <code>y=-2x+9</code>; click the crossing → \\((2,5)\\).",
"Type <code>table</code> with \\((2,5)\\) and \\((0,7)\\); fit <code>y_1 ~ m x_1 + b</code> → \\(m=-1\\)."
],
"ansText": "−1",
"tag": "Hard",
"ans": -1.0
}
]
},
"single": {
"ex": [
{
"text": "A plumber charges \\(y=40x+75\\) dollars for \\(x\\) hours. For one job the total was \\$200. How many hours did the job last?",
"steps": [
"Type <code>y=40x+75</code> and <code>y=200</code>.",
"Click the intersection → \\(x=3.125\\). Enter the decimal in full: 3.125.",
"<i>By hand: \\(40x=125\\Rightarrow x=3.125\\).</i>"
],
"ansText": "3.125",
"tag": "Example",
"ans": 3.125
},
{
"text": "How many distinct real solutions does \\(x^2-12x+27=0\\) have?",
"steps": [
"Turn it into a system: type <code>y=x^2-12x+27</code> and <code>y=0</code>.",
"Count where the parabola crosses the x-axis; click each: \\((3,0)\\) and \\((9,0)\\).",
"Two crossings → two distinct real solutions."
],
"ansText": "C) Two",
"tag": "Example",
"choices": [
"Zero",
"One",
"Two",
"Three"
],
"ansIdx": 2
},
{
"text": "\\(2|4-x|+3|4-x|=\\dfrac{200}{7}\\). What is the positive solution?",
"steps": [
"Type the left side as \\(y\\): <code>y=2abs(4-x)+3abs(4-x)</code> (type <code>abs(</code> for the bars).",
"Type the right side: <code>y=200/7</code>.",
"The V-shaped graph meets the line at \\(x=-\\tfrac{12}{7}\\) and \\(x=\\tfrac{68}{7}\\).",
"The positive solution is \\(\\tfrac{68}{7}\\approx9.714\\) (type the decimal until Desmos stops accepting digits)."
],
"ansText": "68/7 ≈ 9.714",
"tag": "Example",
"ans": 9.714285714285714
},
{
"text": "How many solutions does \\(4(2x-3)+5=8x+1\\) have?",
"steps": [
"Type <code>y=4(2x-3)+5</code> and <code>y=8x+1</code>.",
"The left side simplifies to \\(8x-7\\); both lines have slope 8 but different intercepts → parallel, never meeting."
],
"ansText": "C) Zero",
"tag": "Example",
"choices": [
"Exactly one",
"Exactly two",
"Zero",
"Infinitely many"
],
"ansIdx": 2
},
{
"text": "Solve \\(5\\sqrt{x-3}-2\\sqrt{x-3}=12\\).",
"steps": [
"Type <code>y=5sqrt(x-3)-2sqrt(x-3)</code> and <code>y=12</code>.",
"Click the intersection → \\(x=19\\). <i>(By hand: \\(3\\sqrt{x-3}=12\\Rightarrow x-3=16\\).)</i>"
],
"ansText": "19",
"tag": "Example",
"ans": 19.0
}
],
"pr": [
{
"text": "How many real solutions does \\(\\sqrt{2x+7}=x-4\\) have?",
"steps": [
"Type <code>y=sqrt(2x+7)</code> and <code>y=x-4</code>.",
"They cross only once, at \\((9,5)\\). (The algebra also produces \\(x=1\\), but the graph shows it is extraneous.)"
],
"ansText": "B) One",
"tag": "Hard",
"choices": [
"Zero",
"One",
"Two",
"Infinitely many"
],
"ansIdx": 1
},
{
"text": "What is the sum of all solutions to \\(3|x-2|=x+6\\)?",
"steps": [
"Type <code>y=3abs(x-2)</code> and <code>y=x+6</code>.",
"Click the two intersections \\((0,6)\\) and \\((6,12)\\); sum of x-values \\(=0+6=6\\)."
],
"ansText": "6",
"tag": "Hard",
"ans": 6.0
}
]
},
"nsol": {
"ex": [
{
"text": "In the system \\(3x-ky=7\\) and \\(6x+4y=15\\), \\(k\\) is a constant. For what value of \\(k\\) does the system have no solution?",
"steps": [
"Type <code>3x-ky=7</code> and <code>6x+4y=15</code>; add a slider for \\(k\\).",
"No solution = parallel lines that never touch. Drag \\(k\\) until the two lines are parallel (the intersection point flies off the screen).",
"That happens at \\(k=-2\\): the lines become \\(3x+2y=7\\) and \\(3x+2y=7.5\\) — same slope, different intercepts.",
"<i>By hand: equal slopes \\(\\tfrac{3}{k}=-\\tfrac{6}{4}\\Rightarrow k=-2\\).</i>"
],
"ans": -2,
"ansText": "−2",
"tag": "Example"
},
{
"text": "The system \\(ax+4y=10\\) and \\(9x+12y=c\\) has infinitely many solutions, where \\(a\\) and \\(c\\) are constants. What is the value of \\(a+c\\)?",
"steps": [
"Infinitely many solutions = the SAME line. The \\(y\\)-coefficients go from 4 to 12, so the second equation is the first times 3.",
"Desmos check: type <code>ax+4y=10</code> and <code>9x+12y=c</code> with sliders; set \\(a=3\\) and slide \\(c\\) until the lines merge at \\(c=30\\).",
"\\(a+c=3+30=33\\)."
],
"ans": 33,
"ansText": "33",
"tag": "Example"
},
{
"text": "\\(y=16\\) and \\(y=-9x^2+bx\\) (\\(b>0\\)) have exactly one solution. What is \\(b\\)?",
"steps": [
"Type <code>y=16</code> and <code>y=-9x^2+bx</code>; when prompted, click <b>add slider</b> for \\(b\\).",
"“Exactly one solution” means the horizontal line just touches the parabola once (tangent at the vertex).",
"Drag the \\(b\\) slider up until they meet at a single point. Widen the slider range to 0–50 if needed.",
"They touch once at \\(b=24\\).",
"<i>Check: \\(9x^2-bx+16=0\\) has one root when \\(b^2-4(9)(16)=0\\Rightarrow b^2=576\\Rightarrow b=24\\).</i>"
],
"ansText": "24",
"tag": "Example",
"ans": 24.0
},
{
"text": "The line \\(y=k\\) and the parabola \\(y=x^2-8x+3\\) intersect at exactly one point. What is \\(k\\)?",
"steps": [
"Type <code>y=x^2-8x+3</code> and <code>y=k</code> with a slider \\(k\\).",
"Lower \\(k\\) until the line just touches the parabola once — that's the vertex.",
"Click the vertex → \\((4,-13)\\), so \\(k=-13\\)."
],
"ansText": "−13",
"tag": "Example",
"ans": -13.0
}
],
"pr": [
{
"text": "The line \\(y=cx+2\\) is tangent to the parabola \\(y=x^2+3x+6\\). What is the sum of all possible values of \\(c\\)?",
"steps": [
"Type <code>y=cx+2</code> and <code>y=x^2+3x+6</code>; add a slider for \\(c\\).",
"Slide \\(c\\): the line is tangent (touches once) at two different values — a shallow slope \\(c=-1\\) and a steeper \\(c=7\\).",
"Sum \\(=-1+7=6\\). <i>(Check: \\((3-c)^2=16\\).)</i>"
],
"ansText": "6",
"tag": "Hard",
"ans": 6.0
},
{
"text": "In \\(x^2+6x+c=0\\) there is exactly one real solution. What is \\(c\\)?",
"steps": [
"Type <code>y=x^2+6x+c</code> (slider \\(c\\)) and <code>y=0</code>.",
"Slide \\(c\\) up until the parabola just kisses the x-axis (one solution) — at \\(c=9\\).",
"<i>Check: discriminant \\(36-4c=0\\Rightarrow c=9\\).</i>"
],
"ansText": "9",
"tag": "Hard",
"ans": 9.0
},
{
"text": "The equation \\(x^2-10x+c=0\\), where \\(c\\) is a constant, has no real solutions. Which of the following could be the value of \\(c\\)?",
"choices": [
"\\(16\\)",
"\\(24\\)",
"\\(25\\)",
"\\(26\\)"
],
"ansIdx": 3,
"steps": [
"Type <code>y=x^2-10x+c</code> with a slider \\(c\\).",
"No real solutions = the parabola never touches the x-axis. Slide \\(c\\) up: it lifts off the axis only once \\(c>25\\) (at \\(c=25\\) it just touches).",
"Only 26 works. <i>(Discriminant \\(100-4c<0\\Rightarrow c>25\\).)</i>"
],
"ansText": "D) 26",
"tag": "Hard"
},
{
"text": "The line \\(y=kx-3\\), where \\(k>0\\), intersects the parabola \\(y=x^2+x+1\\) at exactly one point. What is the value of \\(k\\)?",
"steps": [
"Type <code>y=x^2+x+1</code> and <code>y=kx-3</code> with a slider \\(k\\).",
"Slide \\(k\\) upward from 0 until the line just touches the parabola (one dot) → \\(k=5\\), touching at \\((2,7)\\).",
"<i>By hand: \\(x^2+(1-k)x+4=0\\) has one root when \\((1-k)^2=16\\Rightarrow k=5\\) or \\(k=-3\\); \\(k>0\\) gives 5.</i>"
],
"ans": 5,
"ansText": "5",
"tag": "Hard"
}
]
},
"constant": {
"ex": [
{
"text": "Which expression is one possible solution to \\(\\dfrac{16k^2}{\\sqrt{16k^2+x^2}}=50-\\dfrac{x^2}{\\sqrt{16k^2+x^2}}\\), where \\(k>0\\)?",
"steps": [
"Type the left side as \\(y\\): <code>y=16k^2/sqrt(16k^2+x^2)</code>; add a slider for \\(k\\).",
"Type the right side: <code>y=50-x^2/sqrt(16k^2+x^2)</code>.",
"Set the slider to any value, say <code>k=6.5</code>, and click the intersection → \\(x\\approx42.708\\).",
"Test the choices at \\(k=6.5\\): type <code>sqrt(50^2-16k^2)</code> → it also equals \\(42.708\\). The others don't match."
],
"ansText": "B) \\(\\sqrt{50^2-16k^2}\\)",
"tag": "Example",
"choices": [
"\\(4k\\)",
"\\(\\sqrt{50^2-16k^2}\\)",
"\\(\\sqrt{50^2+16k^2}\\)",
"\\(50^2+16k^2\\)"
],
"ansIdx": 1
},
{
"text": "\\(x-58=(c-x)(x-58)\\), where \\(c\\) is a constant and \\(c>60\\). Which are solutions? &nbsp; I. \\(c\\) &nbsp; II. \\(58\\) &nbsp; III. \\(c-1\\)",
"steps": [
"Type <code>y=x-58</code> and <code>y=(c-x)(x-58)</code>; add a slider for \\(c\\) and set it above 60, e.g. <code>c=70</code>.",
"Click the two intersection points: their x-values are \\(58\\) and \\(69\\;(=c-1)\\).",
"Slide \\(c\\): one root stays at 58, the other tracks \\(c-1\\); neither equals \\(c\\).",
"<i>Factor: \\((x-58)(1-c+x)=0\\Rightarrow x=58\\) or \\(x=c-1\\).</i>"
],
"ansText": "C) II and III only",
"tag": "Example",
"choices": [
"I and II only",
"I and III only",
"II and III only",
"I, II, and III"
],
"ansIdx": 2
},
{
"text": "In \\(x^2+2cx=24c^2\\) (\\(c>0\\)), which expression is one possible value of \\(x\\)?",
"steps": [
"Type <code>y=x^2+2cx</code> and <code>y=24c^2</code> with a slider \\(c\\); set \\(c=1\\).",
"The intersections are at \\(x=-6\\) and \\(x=4\\) — i.e. \\(-6c\\) and \\(4c\\). Only \\(4c\\) is listed.",
"<i>Factor: \\((x+6c)(x-4c)=0\\).</i>"
],
"ansText": "C) \\(4c\\)",
"tag": "Example",
"choices": [
"\\(6c\\)",
"\\(-8c\\)",
"\\(4c\\)",
"\\(-24c\\)"
],
"ansIdx": 2
}
],
"pr": [
{
"text": "In \\(x^2-10kx+24k^2=0\\) (\\(k>0\\)), which could be a value of \\(x\\)?",
"steps": [
"Type <code>y=x^2-10kx+24k^2</code> (slider \\(k\\)) and <code>y=0</code>; set \\(k=1\\).",
"The x-intercepts are \\((4,0)\\) and \\((6,0)\\) — i.e. \\(4k\\) and \\(6k\\). Only \\(4k\\) is listed."
],
"ansText": "B) \\(4k\\)",
"tag": "Hard",
"choices": [
"\\(3k\\)",
"\\(4k\\)",
"\\(8k\\)",
"\\(-6k\\)"
],
"ansIdx": 1
},
{
"text": "In \\(3x^2=12kx-9k^2\\), which could be a value of \\(x\\)?",
"steps": [
"Type <code>y=3x^2</code> and <code>y=12kx-9k^2</code> (slider \\(k\\)); set \\(k=1\\).",
"The intersections are at \\(x=1\\) and \\(x=3\\), i.e. \\(k\\) and \\(3k\\). Only \\(k\\) is listed."
],
"ansText": "A) \\(k\\)",
"tag": "Hard",
"choices": [
"\\(k\\)",
"\\(2k\\)",
"\\(-k\\)",
"\\(9k\\)"
],
"ansIdx": 0
},
{
"text": "In \\(kx^2-7x+2=0\\), \\(x=2\\) is one solution. What is the other solution?",
"steps": [
"Type <code>y=kx^2-7x+2</code> (slider \\(k\\)) and the point <code>(2,0)</code>.",
"Slide \\(k\\) until the curve passes through \\((2,0)\\) — at \\(k=3\\).",
"Click the other x-intercept → \\((0.333\\ldots,0)=\\tfrac13\\)."
],
"ansText": "1/3",
"tag": "Hard",
"ans": 0.3333333333333333
}
]
},
"rpoints": {
"ex": [
{
"text": "\\(3x+2y=8\\) and \\(9x+6y=24\\) (the same line). For each real \\(r\\), which point lies on each equation?",
"steps": [
"Type both equations: <code>3x+2y=8</code> and <code>9x+6y=24</code>; they draw the same line.",
"Type choice B as a point with a slider: <code>(-2r/3+8/3, r)</code>; add slider \\(r\\).",
"Drag \\(r\\) from \\(-10\\) to \\(10\\): the point stays on the line the whole time, so B is correct (test the others the same way).",
"<i>Set \\(y=r\\) in \\(3x+2y=8\\Rightarrow x=\\tfrac{8}{3}-\\tfrac{2r}{3}\\).</i>"
],
"ansText": "B) \\((-\\tfrac{2r}{3}+\\tfrac{8}{3},\\,r)\\)",
"tag": "Example",
"choices": [
"\\((\\tfrac{r}{3}+2,\\,-\\tfrac{r}{2}+12)\\)",
"\\((-\\tfrac{2r}{3}+\\tfrac{8}{3},\\,r)\\)",
"\\((r,\\,\\tfrac{3r}{2}+4)\\)",
"\\((r,\\,-\\tfrac{3r}{2}+4)\\)"
],
"ansIdx": 1
},
{
"text": "\\(3x+4y=12\\) and \\(6x+8y=24\\). For each real \\(r\\), which point lies on each equation?",
"steps": [
"Type both equations — they draw the same line.",
"Type each choice as a point with a slider \\(r\\) and drag; only choice B stays on the line.",
"<i>Set \\(x=r\\Rightarrow y=\\tfrac{12-3r}{4}=-\\tfrac{3r}{4}+3\\).</i>"
],
"ansText": "B) \\((r,-\\tfrac{3r}{4}+3)\\)",
"tag": "Example",
"choices": [
"\\((r,\\;\\tfrac{4r}{3}+3)\\)",
"\\((r,\\;-\\tfrac{3r}{4}+3)\\)",
"\\((4r,\\;3r+3)\\)",
"\\((-\\tfrac{4r}{3}+4,\\;3r)\\)"
],
"ansIdx": 1
}
],
"pr": [
{
"text": "\\(2x-5y=20\\) and \\(-6x+15y=-60\\). For each real \\(r\\), which point lies on each equation?",
"steps": [
"Type <code>2x-5y=20</code> and <code>-6x+15y=-60</code> — the same line draws twice.",
"Type <code>(r, 2r/5-4)</code>, add slider \\(r\\), and drag: the point stays on the line (the others leave it).",
"<i>Set \\(x=r\\Rightarrow y=\\tfrac{2r}{5}-4\\).</i>"
],
"ansText": "A) \\((r,\\tfrac{2r}{5}-4)\\)",
"tag": "Hard",
"choices": [
"\\((r,\\tfrac{2r}{5}-4)\\)",
"\\((r,-\\tfrac{2r}{5}-4)\\)",
"\\((5r,2r-4)\\)",
"\\((r,\\tfrac{5r}{2}-4)\\)"
],
"ansIdx": 0
},
{
"text": "\\(4x+3y=24\\) and \\(8x+6y=48\\). For each real \\(r\\), which point lies on each equation?",
"steps": [
"Type both equations (same line). Test <code>(3r, -4r+8)</code> with a slider \\(r\\) — it rides the line.",
"<i>Set \\(x=3r\\Rightarrow y=8-4r\\).</i>"
],
"ansText": "A) \\((3r,-4r+8)\\)",
"tag": "Hard",
"choices": [
"\\((3r,-4r+8)\\)",
"\\((r,-\\tfrac{4r}{3}+8)\\)",
"\\((3r,4r+8)\\)",
"\\((3r,-4r-8)\\)"
],
"ansIdx": 0
},
{
"text": "A line passes through \\((1,5)\\) and \\((4,11)\\). For each real \\(r\\), which point lies on it?",
"steps": [
"Find the line: <code>table</code> the two points, <code>y_1 ~ m x_1 + b</code> → \\(y=2x+3\\).",
"Test <code>(r, 2r+3)</code> with a slider \\(r\\) — it rides the line."
],
"ansText": "A) \\((r,2r+3)\\)",
"tag": "Hard",
"choices": [
"\\((r,2r+3)\\)",
"\\((2r,r+3)\\)",
"\\((r,2r-3)\\)",
"\\((r,-2r+3)\\)"
],
"ansIdx": 0
}
]
},
"ineq": {
"ex": [
{
"text": "\\(y>20\\) and \\(3x+y<10\\). The point \\((x,47)\\) is a solution. Which could be the value of \\(x\\)?",
"steps": [
"Type the inequalities <code>y&gt;20</code> and <code>3x+y&lt;10</code>; Desmos shades each region and the solution set is the overlap.",
"Test a candidate by typing it as a point: <code>(-15,47)</code>. If the dot lands in the overlap it works.",
"\\((-15,47)\\) lands inside; the others don't.",
"<i>Check: \\(47>20\\) always; \\(3x+47<10\\Rightarrow x<-12.3\\).</i>"
],
"ansText": "A) \\(-15\\)",
"tag": "Example",
"choices": [
"\\(-15\\)",
"\\(-8\\)",
"\\(2\\)",
"\\(9\\)"
],
"ansIdx": 0
},
{
"text": "\\(y\\le 2x+5\\) and \\(y\\le -x+14\\). What is the maximum \\(y\\)-value that satisfies the system?",
"steps": [
"Type <code>y&lt;=2x+5</code> and <code>y&lt;=-x+14</code> (type <code>&lt;=</code> for ≤). The overlap is the region under both lines.",
"The highest point of that overlap is where the two boundary lines cross. Click it → \\((3,11)\\).",
"The largest possible \\(y\\) is 11."
],
"ansText": "11",
"tag": "Example",
"ans": 11.0
},
{
"text": "Seedlings cover 2 ft² each, mature plants 1 ft² each, total ≥ 70 ft². Each seedling shades ≤ 2 mature plants, but 5 seedlings shade none, so mature plants ≤ twice the remaining seedlings. Minimum number of seedlings?",
"steps": [
"Let \\(x=\\) seedlings, \\(y=\\) mature plants. Coverage: <code>2x+y&gt;=70</code>; shading: <code>y&lt;=2(x-5)</code>; and <code>y&gt;=0</code>.",
"Type all three; the left-most point of the overlap gives the fewest seedlings.",
"That edge: \\(2x+2(x-5)=70\\Rightarrow 4x=80\\Rightarrow x=20\\)."
],
"ansText": "B) 20",
"tag": "Example",
"choices": [
"15",
"20",
"30",
"35"
],
"ansIdx": 1
}
],
"pr": [
{
"text": "A caterer makes small trays (serve 4 people) and large trays (serve 10 people). They must serve at least 200 people, and the number of large trays can be at most twice the number of small trays. What is the minimum number of small trays?",
"steps": [
"Let \\(x=\\) small, \\(y=\\) large. Coverage: <code>4x+10y&gt;=200</code>; limit: <code>y&lt;=2x</code>; and <code>y&gt;=0</code>.",
"Type all three; the overlap is the feasible region. The fewest small trays is the left-most \\(x\\) in it.",
"That edge is where \\(4x+10(2x)=200\\Rightarrow x=8.3\\), so you need 9 whole trays."
],
"ansText": "B) 9",
"tag": "Hard",
"choices": [
"8",
"9",
"10",
"12"
],
"ansIdx": 1
},
{
"text": "The point \\((a,12)\\) satisfies \\(y<-2x+20\\) and \\(y\\ge 3x-18\\). What is the greatest possible integer value of \\(a\\)?",
"steps": [
"Type <code>y&lt;-2x+20</code> and <code>y&gt;=3x-18</code>; the overlap is the solution set.",
"Type <code>(a,12)</code> with a slider; drag \\(a\\) right until the dot leaves the overlap — it stays in for \\(a<4\\).",
"Greatest whole-number \\(a=3\\). <i>(12 < −2a+20 → a<4; 12 ≥ 3a−18 → a≤10.)</i>"
],
"ansText": "3",
"tag": "Hard",
"ans": 3.0
},
{
"text": "A point satisfies both \\(y\\ge x^2-4\\) and \\(y\\le -x^2+12\\). What is the greatest possible value of \\(x\\)?",
"steps": [
"Type <code>y&gt;=x^2-4</code> and <code>y&lt;=-x^2+12</code>; the lens-shaped overlap is the region.",
"Click the right-most point of the overlap → \\(x=2\\sqrt2\\approx2.828\\).",
"<i>Boundaries meet when \\(x^2-4=-x^2+12\\Rightarrow x^2=8\\).</i>"
],
"ansText": "2√2 ≈ 2.828",
"tag": "Hard"
}
]
},
"equiv": {
"ex": [
{
"text": "Which expression is equivalent to \\(\\dfrac{x}{x-2}+\\dfrac{x}{2(2-x)}\\) (\\(x\\ne2\\))?",
"steps": [
"Graph the original: <code>y=x/(x-2)+x/(2(2-x))</code>.",
"Graph each choice on its own line, e.g. <code>y=x/(2(x-2))</code>; the one lying exactly on top of the original is the match.",
"Choice C coincides perfectly.",
"<i>Since \\(2(2-x)=-2(x-2)\\): \\(\\tfrac{x}{x-2}-\\tfrac{x}{2(x-2)}=\\tfrac{x}{2(x-2)}\\).</i>"
],
"ansText": "C) \\(\\dfrac{x}{2(x-2)}\\)",
"tag": "Example",
"choices": [
"\\(-\\dfrac{x}{x-2}\\)",
"\\(-\\dfrac{x}{2(x-2)}\\)",
"\\(\\dfrac{x}{2(x-2)}\\)",
"\\(\\dfrac{3x}{2(x-2)}\\)"
],
"ansIdx": 2
},
{
"text": "Which expression is equivalent to \\(\\dfrac{y+12}{x-8}+\\dfrac{y(x-8)}{x^2y-8xy}\\)?",
"steps": [
"There are two variables, so fix one: type <code>Y=1</code> (a new name), then graph the original with <code>Y</code> in place of \\(y\\): <code>g(x)=(Y+12)/(x-8)+Y(x-8)/(x^2 Y-8x Y)</code>.",
"Graph each answer choice the same way (with <code>Y</code>) and compare; choice C overlaps.",
"<i>The second term simplifies to \\(1/x\\); summing over \\(x(x-8)\\) and scaling by \\(y\\) gives \\(\\tfrac{xy^2+13xy-8y}{x^2y-8xy}\\).</i>"
],
"ansText": "C) \\(\\dfrac{xy^2+13xy-8y}{x^2y-8xy}\\)",
"tag": "Example",
"choices": [
"\\(\\dfrac{xy+y+4}{x^3y-16x^2y+64xy}\\)",
"\\(\\dfrac{xy+9y+12}{x^2y-8xy+x-8}\\)",
"\\(\\dfrac{xy^2+13xy-8y}{x^2y-8xy}\\)",
"\\(\\dfrac{xy^2+13xy-8y}{x^3y-16x^2y+64xy}\\)"
],
"ansIdx": 2
},
{
"text": "Which expression equals \\(\\dfrac{3}{x+2}+\\dfrac{4}{x-2}\\) (\\(x\\ne\\pm2\\))?",
"steps": [
"Type <code>y=3/(x+2)+4/(x-2)</code> and each answer choice.",
"The graph that overlaps perfectly is \\(\\dfrac{7x+2}{x^2-4}\\). <i>(Common denominator: \\(3(x-2)+4(x+2)=7x+2\\).)</i>"
],
"ansText": "C) \\(\\dfrac{7x+2}{x^2-4}\\)",
"tag": "Example",
"choices": [
"\\(\\dfrac{7x+8}{x^2-4}\\)",
"\\(\\dfrac{7}{2x}\\)",
"\\(\\dfrac{7x+2}{x^2-4}\\)",
"\\(\\dfrac{7x+14}{x^2+4}\\)"
],
"ansIdx": 2
},
{
"text": "Which expression equals \\((x+3y)^2-(x-2y)^2\\)?",
"steps": [
"Fix \\(y\\): type <code>Y=1</code>, then <code>y=(x+3Y)^2-(x-2Y)^2</code> — it graphs the line \\(10x+5\\).",
"Test each choice with \\(Y=1\\); only \\(10xy+5y^2\\) gives \\(10x+5\\).",
"<i>Expand: \\((x^2+6xy+9y^2)-(x^2-4xy+4y^2)=10xy+5y^2\\).</i>"
],
"ansText": "C) \\(10xy+5y^2\\)",
"tag": "Example",
"choices": [
"\\(2x^2+2xy+13y^2\\)",
"\\(10xy+13y^2\\)",
"\\(10xy+5y^2\\)",
"\\(2xy+5y^2\\)"
],
"ansIdx": 2
}
],
"pr": [
{
"text": "Which expression is equivalent to \\(\\dfrac{2x^2+x-15}{x+3}\\) (\\(x\\ne-3\\))?",
"steps": [
"Type <code>y=(2x^2+x-15)/(x+3)</code>.",
"Type each choice as \\(y\\); the line that lies exactly on the original is \\(2x-5\\)."
],
"ansText": "A) \\(2x-5\\)",
"tag": "Hard",
"choices": [
"\\(2x-5\\)",
"\\(2x+5\\)",
"\\(2x-15\\)",
"\\(x-5\\)"
],
"ansIdx": 0
},
{
"text": "Which expression is equivalent to \\(\\dfrac{x^3-8}{x-2}\\) (\\(x\\ne2\\))?",
"steps": [
"Type <code>y=(x^3-8)/(x-2)</code> and each choice.",
"The overlapping graph is \\(x^2+2x+4\\) (difference of cubes)."
],
"ansText": "A) \\(x^2+2x+4\\)",
"tag": "Hard",
"choices": [
"\\(x^2+2x+4\\)",
"\\(x^2-2x+4\\)",
"\\(x^2+4\\)",
"\\(x^2+2x-4\\)"
],
"ansIdx": 0
},
{
"text": "Which expression is equivalent to \\(\\dfrac{3}{x-1}-\\dfrac{2}{x+4}\\)?",
"steps": [
"Type <code>y=3/(x-1)-2/(x+4)</code> and each choice.",
"The match is \\(\\dfrac{x+14}{x^2+3x-4}\\). <i>(\\(3(x+4)-2(x-1)=x+14\\).)</i>"
],
"ansText": "A) \\(\\dfrac{x+14}{x^2+3x-4}\\)",
"tag": "Hard",
"choices": [
"\\(\\dfrac{x+14}{x^2+3x-4}\\)",
"\\(\\dfrac{5x+10}{x^2+3x-4}\\)",
"\\(\\dfrac{1}{x+5}\\)",
"\\(\\dfrac{x-10}{x^2+3x-4}\\)"
],
"ansIdx": 0
}
]
},
"custom": {
"ex": [
{
"text": "\\(f(x)=\\dfrac{a}{x-b}\\) is a rational function passing through \\((5,3)\\) and \\((9,1)\\). What is \\(a+b\\)?",
"steps": [
"Type <code>table</code> and enter \\((5,3)\\) and \\((9,1)\\).",
"There is no built-in rational fit, so type the form yourself: <code>y_1 ~ a/(x_1 - b)</code>.",
"Desmos solves \\(a=6,\\;b=3\\).",
"\\(a+b=9\\)."
],
"ansText": "9",
"tag": "Example",
"ans": 9.0
},
{
"text": "\\(h(x)=x^3+ax^2+bx+c\\) has integer constants and zeros \\(-5,6,7\\). What is \\(c\\)?",
"steps": [
"At a zero the output is 0, so type <code>table</code> with \\(x_1=-5,6,7\\) and \\(y_1=0,0,0\\).",
"Fit the given cubic form: <code>y_1 ~ x_1^3 + a x_1^2 + b x_1 + c</code>.",
"Read the panel: \\(a=-8,\\;b=-23,\\;c=210\\)."
],
"ansText": "210",
"tag": "Example",
"ans": 210.0
},
{
"text": "\\((4x-29)(15x+8)\\) is equivalent to \\(ax^2+bx+c\\). What is \\(b\\)?",
"steps": [
"No table needed — match the two forms over sample x-values. Type <code>(4x_1-29)(15x_1+8) ~ a x_1^2 + b x_1 + c</code>.",
"On the next line type <code>x_1 = [1 ... 5]</code>; this feeds Desmos five points of the left side.",
"Desmos fits \\(a=60,\\;b=-403,\\;c=-232\\)."
],
"ansText": "−403",
"tag": "Example",
"ans": -403.0
},
{
"text": "\\(\\left(\\tfrac{a}{6}\\right)x^2+\\left(\\tfrac{b}{6}\\right)x+\\tfrac{c}{6}=-12(5x-4)^2+6(5x-3)^2\\) for all \\(x\\). What is \\(a+b+c\\)?",
"steps": [
"Type the whole equation as a regression, using \\(x_1\\) everywhere and <code>~</code> for the equals sign:",
"<code>(a/6)x_1^2 + (b/6)x_1 + c/6 ~ -12(5x_1-4)^2 + 6(5x_1-3)^2</code>, then <code>x_1 = [1 ... 5]</code>.",
"Desmos returns \\(a=-900,\\;b=1800,\\;c=-828\\) (RMSE = 0, an exact match).",
"\\(a+b+c=-900+1800-828=72\\)."
],
"ansText": "72",
"tag": "Example",
"ans": 72.0
},
{
"text": "For what value of \\(x\\) is \\(\\sqrt[5]{12y}\\,\\bigl(\\sqrt[4]{12y}\\bigr)^3\\) equivalent to \\((12y)^{38x}\\), where \\(y>1\\)?",
"steps": [
"Here \\(y\\) is the free variable, so sample \\(y\\) instead of \\(x\\). Type <code>(12y_1)^(1/5) * ((12y_1)^(1/4))^3 ~ (12y_1)^(38 x_1)</code>.",
"On the next line type <code>y_1 = [2 ... 5]</code> (the fifth root is the \\(1/5\\) power, the fourth root is \\(1/4\\)).",
"Desmos solves for the single unknown \\(x_1=0.025\\).",
"<i>Check: \\(\\tfrac15+\\tfrac34=\\tfrac{19}{20}=38x\\Rightarrow x=0.025\\).</i>"
],
"ansText": "0.025",
"tag": "Example",
"ans": 0.025
},
{
"text": "\\(f(x)=ax^2+4x+c\\) opens upward with vertex \\((h,k)\\), \\(k<0\\), and \\(f(-9)=f(3)\\). Which must be true? &nbsp; I. \\(c<0\\) &nbsp; II. \\(a\\ge1\\)",
"steps": [
"\\(f(-9)=f(3)\\) means the two inputs are mirror images about the vertex, so \\(h=\\tfrac{-9+3}{2}=-3\\) and \\(f(x)=a(x+3)^2+k\\).",
"Match vertex form to standard form over samples: <code>a(x_1+3)^2+k ~ a x_1^2+4x_1+c</code>, then <code>x_1 = [1 ... 5]</code>, with a slider \\(k<0\\).",
"Read: \\(a=\\tfrac23\\) always (not \\(\\ge1\\)), and as you slide \\(k\\) toward 0 the value of \\(c\\) becomes positive (not always \\(<0\\)).",
"So I is false and II is false."
],
"ansText": "D) Neither I nor II",
"tag": "Example",
"choices": [
"I only",
"II only",
"I and II",
"Neither I nor II"
],
"ansIdx": 3
},
{
"text": "\\(6x^2-ax-35=(bx+c)(x+d)\\) with integer constants. Which must be an integer?",
"steps": [
"Match the two sides over samples: <code>6x_1^2-ax_1-35 ~ (b x_1+c)(x_1+d)</code>, then <code>x_1 = [1 ... 5]</code> → \\(b=6,\\;d=-35\\).",
"A regression gives only one factoring, so use the structure: expanding, \\(cd=-35\\), hence \\(d=-35/c\\).",
"Then \\(\\dfrac{35}{d}=\\dfrac{35}{-35/c}=-c\\), always an integer (the other options need not be)."
],
"ansText": "D) \\(\\dfrac{35}{d}\\)",
"tag": "Example",
"choices": [
"\\(\\dfrac{a}{b}\\)",
"\\(\\dfrac{a}{c}\\)",
"\\(\\dfrac{c}{35}\\)",
"\\(\\dfrac{35}{d}\\)"
],
"ansIdx": 3
},
{
"text": "\\(g(x)=\\dfrac{f(x)}{x+2}\\), \\(f\\) quadratic, y‑intercept of \\(f\\) is \\((0,10)\\), and \\(g\\) passes through \\((1,5)\\) and \\((4,7)\\). Find \\(g(3)\\).",
"steps": [
"\\(f(0)=10\\) fixes the constant term \\(c=10\\), so \\(f(x)=ax^2+bx+10\\). Type <code>table</code> with \\((1,5)\\) and \\((4,7)\\).",
"Fit the rational form: <code>y_1 ~ (a x_1^2 + b x_1 + 10)/(x_1+2)</code> → \\(a=1,\\;b=4\\).",
"So \\(f(x)=x^2+4x+10\\) and \\(g(3)=\\dfrac{9+12+10}{5}=\\dfrac{31}{5}=6.2\\)."
],
"ansText": "6.2  (= 31/5)",
"tag": "Example",
"ans": 6.2
},
{
"text": "\\(ax^2+c=(2x+b)(x-3)-(x-1)^2\\) is true for all \\(x\\). Find \\(a+b+c\\).",
"steps": [
"Match the forms over samples: <code>a x_1^2 + c ~ (2x_1+b)(x_1-3)-(x_1-1)^2</code>.",
"On the next line type <code>x_1=[1...5]</code>.",
"Desmos returns \\(a=1,\\;b=4,\\;c=-13\\), so \\(a+b+c=-8\\)."
],
"ansText": "−8",
"tag": "Example",
"ans": -8.0
},
{
"text": "\\(\\dfrac{a^{-1/3}\\cdot a^{k}}{a^{2}}=a^{-5/6}\\), with \\(a>1\\). Find \\(k\\).",
"steps": [
"Match exponents with a regression: <code>(y_1^(-1/3) * y_1^k)/y_1^2 ~ y_1^(-5/6)</code>, then <code>y_1=[2...6]</code> → \\(k=1.5\\).",
"<i>By hand: \\(-\\tfrac13+k-2=-\\tfrac56\\Rightarrow k=\\tfrac32\\).</i>"
],
"ansText": "1.5  (= 3/2)",
"tag": "Example",
"ans": 1.5
}
],
"pr": [
{
"text": "The equation \\(ax^2+bx+c=5(2x-1)^2-3(x+4)(x-2)\\) is true for all \\(x\\). What is \\(a+b+c\\)?",
"steps": [
"Match the forms: <code>a x_1^2 + b x_1 + c ~ 5(2x_1-1)^2 - 3(x_1+4)(x_1-2)</code>, then <code>x_1 = [1 ... 5]</code> → \\(a=17,\\;b=-26,\\;c=29\\).",
"\\(a+b+c=20\\). <i>Shortcut: \\(a+b+c\\) is the right side at \\(x=1\\): \\(5(1)-3(5)(-1)=20\\).</i>"
],
"ansText": "20",
"tag": "Hard",
"ans": 20.0
},
{
"text": "The polynomial \\(p(x)=x^3+bx^2+cx+d\\) has zeros \\(-4,1,6\\). What is \\(b+c+d\\)?",
"steps": [
"Type <code>table</code> with \\(x_1=-4,1,6\\) and \\(y_1=0,0,0\\).",
"Fit <code>y_1 ~ x_1^3 + b x_1^2 + c x_1 + d</code> → \\(b=-3,\\;c=-22,\\;d=24\\).",
"\\(b+c+d=-1\\)."
],
"ansText": "−1",
"tag": "Hard",
"ans": -1.0
},
{
"text": "If \\(\\dfrac{a^{3/4}\\cdot a^{1/2}}{a^{-1/4}}=a^{k}\\) for \\(a>1\\), what is \\(k\\)?",
"steps": [
"Add the exponents: \\(\\tfrac34+\\tfrac12-(-\\tfrac14)=\\tfrac32\\).",
"<i>Desmos way: <code>(y_1^(3/4) y_1^(1/2))/y_1^(-1/4) ~ y_1^k</code>, <code>y_1=[2...6]</code> → \\(k=1.5\\).</i>"
],
"ansText": "3/2 = 1.5",
"tag": "Hard",
"ans": 1.5
},
{
"text": "The function \\(f(x)=ax^2+bx+c\\) has solutions \\(x=3\\) and \\(x=-5\\). If \\(a\\) is an integer greater than 1, what is the least possible value of \\(a+b\\)?",
"steps": [
"With roots 3 and \\(-5\\), \\(f(x)=a(x-3)(x+5)=ax^2+2ax-15a\\), so \\(b=2a\\).",
"\\(a+b=3a\\); the smallest integer \\(a>1\\) is 2 → \\(a+b=6\\). <i>(Verify with <code>y=a(x-3)(x+5)</code>, slider \\(a=2\\).)</i>"
],
"ansText": "6",
"tag": "Hard",
"ans": 6.0
},
{
"text": "\\(4x^2-ax-15=(bx+c)(x+d)\\) with integer \\(b,c,d\\). Which must be an integer?",
"steps": [
"Match the forms: <code>4x_1^2 - a x_1 - 15 ~ (b x_1 + c)(x_1 + d)</code>, <code>x_1=[1...5]</code> → \\(b=4\\).",
"The x-coefficient gives \\(a=-(4d+c)\\), so \\(\\dfrac{a+c}{b}=\\dfrac{-4d}{4}=-d\\), always an integer."
],
"ansText": "C) \\(\\dfrac{a+c}{b}\\)",
"tag": "Hard",
"choices": [
"\\(\\dfrac{a}{b}\\)",
"\\(\\dfrac{a}{d}\\)",
"\\(\\dfrac{a+c}{b}\\)",
"\\(\\dfrac{a}{c}\\)"
],
"ansIdx": 2
},
{
"text": "\\(6x^2+7x-20=(2x+p)(3x+q)\\) with integers \\(p,q\\). What is \\(p+q\\)?",
"steps": [
"Expanding, \\((2x+p)(3x+q)=6x^2+(2q+3p)x+pq\\), so \\(pq=-20\\) and \\(2q+3p=7\\).",
"Testing factor pairs gives \\(p=5,\\;q=-4\\) — confirm by graphing <code>y=(2x+5)(3x-4)</code> on top of <code>y=6x^2+7x-20</code> (they coincide).",
"\\(p+q=1\\)."
],
"ansText": "1",
"tag": "Hard",
"ans": 1.0
}
]
},
"interms": {
"ex": [
{
"text": "\\(\\dfrac{20}{p}=\\dfrac{20}{q}-\\dfrac{20}{r}-\\dfrac{20}{s}\\) relates positive variables. Which is equivalent to \\(q\\)?",
"steps": [
"There is only one value of \\(q\\), so a numeric test is quick. Add sliders and pick values, e.g. <code>p=1.5</code>, <code>r=5.8</code>, <code>s=4.5</code>.",
"Find \\(q\\) by graphing <code>y=20/p</code> and <code>y=20/x-20/r-20/s</code> (with \\(q\\to x\\)); click the intersection → \\(x\\approx0.9422\\).",
"Evaluate each choice with those values — choice C, <code>prs/(pr+ps+rs)</code>, gives \\(0.9422\\).",
"<i>Algebra: \\(\\tfrac{20}{q}=\\tfrac{20}{p}+\\tfrac{20}{r}+\\tfrac{20}{s}\\Rightarrow q=\\tfrac{prs}{pr+ps+rs}\\).</i>"
],
"ansText": "C) \\(\\dfrac{prs}{pr+ps+rs}\\)",
"tag": "Example",
"choices": [
"\\(p+r+s\\)",
"\\(20(p+r+s)\\)",
"\\(\\dfrac{prs}{pr+ps+rs}\\)",
"\\(\\dfrac{prs}{20p+20r+20s}\\)"
],
"ansIdx": 2
},
{
"text": "\\(\\dfrac{6}{p}=\\dfrac{4}{q}+\\dfrac{4}{r}-\\dfrac{4}{s}\\) with \\(p,q,r,s\\) positive. Which equals \\(s\\)?",
"steps": [
"Add sliders \\(p,q,r\\) with chosen values. Solve for \\(s\\) by graphing <code>y=6/p</code> and <code>y=4/q+4/r-4/x</code> (s is x); click the intersection.",
"Compare to each choice numerically — <code>2pqr/(2pq+2pr-3qr)</code> matches.",
"<i>Isolate: \\(\\tfrac{4}{s}=\\tfrac{4}{q}+\\tfrac{4}{r}-\\tfrac{6}{p}\\Rightarrow s=\\tfrac{2pqr}{2pq+2pr-3qr}\\).</i>"
],
"ansText": "B) \\(s=\\dfrac{2pqr}{2pq+2pr-3qr}\\)",
"tag": "Example",
"choices": [
"\\(s=q+r-p\\)",
"\\(s=\\dfrac{2pqr}{2pq+2pr-3qr}\\)",
"\\(s=\\dfrac{2pq+2pr-3qr}{2pqr}\\)",
"\\(s=\\dfrac{2pqr}{3qr-2pq-2pr}\\)"
],
"ansIdx": 1
}
],
"pr": [
{
"text": "\\(\\dfrac{5}{a}=\\dfrac{2}{b}+\\dfrac{3}{c}\\). Which of the following equals \\(a\\)?",
"steps": [
"Add sliders \\(b,c\\) and set values (e.g. \\(b=2,c=5\\)). Solve for \\(a\\) by graphing <code>y=5/x</code> and <code>y=2/b+3/c</code>; click the intersection.",
"Compare that x to each choice at \\(b=2,c=5\\): <code>5bc/(2c+3b)</code> matches.",
"<i>\\(5/a=(2c+3b)/(bc)\\Rightarrow a=5bc/(2c+3b)\\).</i>"
],
"ansText": "A) \\(\\dfrac{5bc}{2c+3b}\\)",
"tag": "Hard",
"choices": [
"\\(\\dfrac{5bc}{2c+3b}\\)",
"\\(\\dfrac{2c+3b}{5bc}\\)",
"\\(\\dfrac{5bc}{2b+3c}\\)",
"\\(5bc(2c+3b)\\)"
],
"ansIdx": 0
},
{
"text": "\\(\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{q}\\). Which of the following equals \\(p\\)?",
"steps": [
"Add sliders \\(f,q\\); test each choice against the graphed solution for \\(p\\).",
"<i>\\(1/p=1/f-1/q=(q-f)/(fq)\\Rightarrow p=fq/(q-f)\\).</i>"
],
"ansText": "A) \\(\\dfrac{fq}{q-f}\\)",
"tag": "Hard",
"choices": [
"\\(\\dfrac{fq}{q-f}\\)",
"\\(q-f\\)",
"\\(\\dfrac{q-f}{fq}\\)",
"\\(\\dfrac{fq}{q+f}\\)"
],
"ansIdx": 0
},
{
"text": "\\(T=\\dfrac{2mn}{m+n}\\). Which of the following equals \\(n\\)?",
"steps": [
"Add sliders \\(T,m\\); graph and test the choices.",
"<i>\\(T(m+n)=2mn\\Rightarrow Tm=n(2m-T)\\Rightarrow n=Tm/(2m-T)\\).</i>"
],
"ansText": "A) \\(\\dfrac{Tm}{2m-T}\\)",
"tag": "Hard",
"choices": [
"\\(\\dfrac{Tm}{2m-T}\\)",
"\\(\\dfrac{Tm}{2m+T}\\)",
"\\(\\dfrac{2m-T}{Tm}\\)",
"\\(\\dfrac{2mn}{T}-m\\)"
],
"ansIdx": 0
}
]
},
"lists": {
"ex": [
{
"text": "Solve the system \\(a+b=5,\\; ab=6\\) using a regression.",
"steps": [
"Put both equations on ONE line with an element list so Desmos treats the \\(a\\)'s and \\(b\\)'s as the same constants:",
"<code>[a + b, a*b] ~ [5, 6]</code>.",
"Read the panel: \\(a=3,\\;b=2\\) (the pairing \\(2,3\\) is the same solution)."
],
"ansText": "a = 3, b = 2",
"tag": "Example"
},
{
"text": "\\(f(x)=ax^2+bx+c\\) with \\(f(2)=7\\), \\(f(5)=13\\), and vertex x-coordinate \\(8\\). What is \\(f(17)\\)?",
"steps": [
"First define the function with sliders: <code>f(x)=ax^2+bx+c</code>.",
"The vertex x-coordinate is \\(-b/(2a)=8\\). Put all three facts in one element-list regression: <code>[f(2), f(5), -b/(2a)] ~ [7, 13, 8]</code>.",
"Desmos solves \\(a=-\\tfrac29,\\;b=\\tfrac{32}{9},\\;c=\\tfrac79\\).",
"Now type <code>f(17)</code> → \\(-3\\)."
],
"ansText": "−3",
"tag": "Example",
"ans": -3.0
},
{
"text": "The number \\(c\\) is 150% greater than \\(d\\), and \\(d\\) is 75% less than 58. What is \\(c\\)?",
"steps": [
"Each sentence is an equation. “150% greater than \\(d\\)” \\(= d+150\\%\\) of \\(d\\); “75% less than 58” \\(=58-75\\%\\) of 58.",
"Put them on one line: <code>[c, d] ~ [150% of d + d, 58 - 75% of 58]</code> (type the <code>%</code> sign and Desmos writes “of”).",
"Read: \\(c=36.25,\\;d=14.5\\)."
],
"ansText": "36.25",
"tag": "Example",
"ans": 36.25
},
{
"text": "Sophomores \\(=120\\%\\) of freshmen; freshmen \\(=90\\%\\) of juniors. Sophomores are \\(p\\%\\) more than juniors. Find \\(p\\).",
"steps": [
"Let juniors \\(=100\\). Type <code>f=90% of 100</code> → 90, then <code>120% of f</code> → 108.",
"108 is 8 more than 100 → \\(8\\%\\)."
],
"ansText": "8",
"tag": "Example",
"ans": 8.0
}
],
"pr": [
{
"text": "At a school, the number of juniors is 150% of the number of seniors, and the number of sophomores is 60% of the number of juniors. If there are 40 seniors, how many sophomores are there?",
"steps": [
"Type <code>j=150% of 40</code> → 60, then <code>60% of j</code> → 36 (type <code>%</code> and Desmos writes “of”)."
],
"ansText": "36",
"tag": "Hard",
"ans": 36.0
},
{
"text": "For two numbers, \\(a+b=7\\) and \\(ab=10\\). What is \\(a^2+b^2\\)?",
"steps": [
"Solve the system on one line: <code>[a+b, a*b] ~ [7, 10]</code> → \\(a=5,\\;b=2\\).",
"Type <code>a^2+b^2</code> → 29. <i>(Or \\((a+b)^2-2ab=49-20\\).)</i>"
],
"ansText": "29",
"tag": "Hard",
"ans": 29.0
},
{
"text": "The mean of 6 numbers is 15. When two more numbers are added, the mean of all 8 becomes 18. What is the sum of the two added numbers?",
"steps": [
"Sum of 6 \\(=6\\times15=90\\); sum of 8 \\(=8\\times18=144\\) (type <code>6*15</code> and <code>8*18</code>).",
"Added \\(=144-90=54\\)."
],
"ansText": "54",
"tag": "Hard",
"ans": 54.0
}
]
},
"stats": {
"ex": [
{
"text": "For the list \\(A=[85,89,91]\\), find the mean, median, range, and standard deviation.",
"steps": [
"Define the list once: <code>A=[85,89,91]</code>.",
"Then type each statistic on its own line: <code>mean(A)</code>=88.33, <code>median(A)</code>=89, <code>max(A)-min(A)</code>=6, <code>stdev(A)</code>=3.055.",
"<i>SAT standard-deviation questions are conceptual — you rarely need the number, but Desmos has it.</i>"
],
"ansText": "mean 88.33, median 89, range 6, SD ≈ 3.06",
"tag": "Example"
},
{
"text": "Data set: \\(3,5,8,8,11,13\\). Which equal 8?  I. mean  II. median  III. range",
"steps": [
"Type <code>mean([3,5,8,8,11,13])</code> → 8 ✔ and <code>median([3,5,8,8,11,13])</code> → 8 ✔.",
"Type <code>max([3,5,8,8,11,13])-min([3,5,8,8,11,13])</code> → 10 ✗ (the range).",
"So I and II only."
],
"ansText": "B) I and II only",
"tag": "Example",
"choices": [
"I only",
"I and II only",
"II and III only",
"I, II, and III"
],
"ansIdx": 1
},
{
"text": "Seven days: \\(44,47,52,55,48,51,53\\). Adding an 8th day makes the mean of all 8 exactly 3 greater than the mean of the 7. How many visitors on day 8?",
"steps": [
"The mean of the 7 is \\(\\tfrac{350}{7}=50\\) (type <code>mean([44,47,52,55,48,51,53])</code>), so the new mean is 53.",
"Type <code>mean([44,47,52,55,48,51,53,x_1]) ~ 53</code> → \\(x_1=74\\). <i>(Or \\(53\\times8-350=74\\).)</i>"
],
"ansText": "74",
"tag": "Example",
"ans": 74.0
}
],
"pr": [
{
"text": "The data set \\(3,8,10,15,x\\) has a mean of 10. What is the median?",
"steps": [
"Solve for \\(x\\): <code>mean([3,8,10,15,x_1]) ~ 10</code> → \\(x_1=14\\).",
"Type <code>median([3,8,10,14,15])</code> → 10."
],
"ansText": "10",
"tag": "Hard",
"ans": 10.0
},
{
"text": "A data set of five integers has mean 20, median 18, a single mode of 15 (appearing twice), and a maximum of 30. What is the remaining value?",
"steps": [
"The total must be \\(5\\times20=100\\); the set is \\(15,15,18,?,30\\).",
"Type <code>100-(15+15+18+30)</code> → 22 (sorted 15, 15, 18, 22, 30 fits every clue)."
],
"ansText": "22",
"tag": "Hard",
"ans": 22.0
},
{
"text": "A student scored 82, 90, 76, 88 on four tests. What fifth score makes the mean of all five exactly 85?",
"steps": [
"Type <code>mean([82,90,76,88,x_1]) ~ 85</code> → \\(x_1=89\\). <i>(Total must be \\(5\\times85=425\\).)</i>"
],
"ansText": "89",
"tag": "Hard",
"ans": 89.0
}
]
},
"geo": {
"ex": [
{
"text": "What is the value of \\(\\tan\\!\\left(\\dfrac{5\\pi}{6}\\right)\\)?",
"steps": [
"The angle is in radians, so stay in radian mode and type <code>tan((5π)/6)</code> (type <code>pi</code> for \\(\\pi\\)).",
"Desmos shows \\(-0.57735\\ldots\\), which is \\(-\\tfrac{1}{\\sqrt3}=-\\tfrac{\\sqrt3}{3}\\).",
"<i>If it were in degrees, switch to degree mode (⚙) first; \\(\\tfrac{5\\pi}{6}=150^\\circ\\).</i>"
],
"ansText": "A) \\(-\\dfrac{\\sqrt3}{3}\\)",
"tag": "Example",
"choices": [
"\\(-\\dfrac{\\sqrt3}{3}\\)",
"\\(\\dfrac{\\sqrt3}{3}\\)",
"\\(-\\sqrt3\\)",
"\\(\\sqrt3\\)"
],
"ansIdx": 0
},
{
"text": "In the xy-plane, \\(2x^2-6x+2y^2+2y=45\\) is a circle. What is the radius?",
"steps": [
"Type the equation exactly as given: <code>2x^2-6x+2y^2+2y=45</code>; Desmos draws the circle — no completing the square.",
"The grey dots at the very top and bottom are a vertical diameter. Click them: \\((1.5,4.5)\\) and \\((1.5,-5.5)\\).",
"Type <code>distance((1.5,4.5),(1.5,-5.5))</code> → 10, so the radius is \\(10\\div2=5\\).",
"<i>Check: ÷2 then complete squares → \\((x-1.5)^2+(y+0.5)^2=25\\Rightarrow r=5\\).</i>"
],
"ansText": "A) 5",
"tag": "Example",
"choices": [
"\\(5\\)",
"\\(6.5\\)",
"\\(\\sqrt{40}\\)",
"\\(\\sqrt{50}\\)"
],
"ansIdx": 0
},
{
"text": "What is \\(\\sin\\!\\left(\\dfrac{7\\pi}{6}\\right)\\)?",
"steps": [
"In radian mode type <code>sin((7π)/6)</code> → \\(-0.5\\). <i>(\\(\\tfrac{7\\pi}{6}=210^\\circ\\); in degree mode type <code>sin(210)</code>.)</i>"
],
"ansText": "B) \\(-\\tfrac12\\)",
"tag": "Example",
"choices": [
"\\(-\\dfrac{\\sqrt3}{2}\\)",
"\\(-\\dfrac12\\)",
"\\(\\dfrac12\\)",
"\\(\\dfrac{\\sqrt3}{2}\\)"
],
"ansIdx": 1
},
{
"text": "\\(4x^2+40x+4y^2-16y=28\\) is a circle. What is its radius?",
"steps": [
"Type <code>4x^2+40x+4y^2-16y=28</code>; Desmos draws the circle.",
"The top and bottom grey endpoints are 12 apart → diameter 12 → radius 6.",
"<i>By hand: ÷4 then complete the square → \\((x+5)^2+(y-2)^2=36\\).</i>"
],
"ansText": "B) 6",
"tag": "Example",
"choices": [
"\\(\\sqrt{29}\\)",
"6",
"12",
"36"
],
"ansIdx": 1
}
],
"pr": [
{
"text": "What is the value of \\(\\cos\\!\\left(\\dfrac{5\\pi}{3}\\right)\\)?",
"steps": [
"In radian mode type <code>cos((5π)/3)</code> → 0.5. <i>(\\(\\tfrac{5\\pi}{3}=300^\\circ\\).)</i>"
],
"ansText": "B) \\(\\dfrac12\\)",
"tag": "Hard",
"choices": [
"\\(-\\dfrac12\\)",
"\\(\\dfrac12\\)",
"\\(-\\dfrac{\\sqrt3}{2}\\)",
"\\(\\dfrac{\\sqrt3}{2}\\)"
],
"ansIdx": 1
},
{
"text": "The graph of \\(x^2+y^2-6x+8y-11=0\\) is a circle. What is the radius?",
"steps": [
"Type <code>x^2+y^2-6x+8y-11=0</code>; Desmos draws the circle.",
"The top and bottom grey endpoints are 12 apart → diameter 12 → radius 6.",
"<i>Complete the square → \\((x-3)^2+(y+4)^2=36\\).</i>"
],
"ansText": "6",
"tag": "Hard",
"ans": 6.0
},
{
"text": "A circle has center \\((2,-1)\\) and passes through \\((6,2)\\). What is the radius?",
"steps": [
"The radius is the center-to-point distance: type <code>distance((2,-1),(6,2))</code> → 5."
],
"ansText": "5",
"tag": "Hard",
"ans": 5.0
}
]
},
"cant": {
"ex": [
{
"text": "\\(f(x)=ax^2+bx+c\\) has solutions \\(x=1\\) and \\(x=-7\\). If \\(a\\) is an integer greater than 1, what is the least possible value of \\(a+b\\)?",
"steps": [
"With roots 1 and \\(-7\\), \\(f(x)=a(x-1)(x+7)=ax^2+6ax-7a\\), so \\(b=6a\\).",
"\\(a+b=7a\\); the smallest integer \\(a>1\\) is 2 → \\(a+b=14\\)."
],
"ansText": "14",
"tag": "Example",
"ans": 14.0
},
{
"text": "\\(9x^2-ax-44=(bx+c)(x+d)\\) with \\(b,c,d\\) integers. Which must be an integer?",
"steps": [
"Match over samples: <code>9x_1^2 - a x_1 - 44 ~ (b x_1 + c)(x_1 + d)</code>, then <code>x_1=[1...5]</code> → \\(b=9\\).",
"The x-coefficient gives \\(a=-(9d+c)\\), so \\(\\dfrac{a+c}{b}=\\dfrac{-9d}{9}=-d\\), always an integer."
],
"ansText": "C) \\(\\dfrac{a+c}{b}\\)",
"tag": "Example",
"choices": [
"\\(\\dfrac{a}{b}\\)",
"\\(\\dfrac{a}{d}\\)",
"\\(\\dfrac{a+c}{b}\\)",
"\\(\\dfrac{a}{c}\\)"
],
"ansIdx": 2
},
{
"text": "\\(f(x)=\\dfrac{ax^2+bx+c}{2x+d}\\) has a vertical asymptote at \\(x=5\\) and an x‑intercept at \\((2,0)\\). The parabola \\(y=ax^2+bx+c\\) opens downward and \\(f(0)\\ge0\\). What is the greatest possible value of \\(\\dfrac{b}{a}\\)?",
"steps": [
"Vertical asymptote \\(x=5\\): the denominator is 0 there, \\(2(5)+d=0\\Rightarrow d=-10\\).",
"x‑intercept at \\(x=2\\): the numerator is 0 there, \\(4a+2b+c=0\\), so \\(c=-4a-2b\\).",
"\\(f(0)=\\dfrac{c}{-10}\\ge0\\Rightarrow c\\le0\\Rightarrow -4a-2b\\le0\\Rightarrow 2a+b\\ge0\\).",
"“Opens downward” means \\(a<0\\); dividing \\(2a+b\\ge0\\) by the negative \\(a\\) flips the sign: \\(\\dfrac{b}{a}\\le-2\\). The greatest value is \\(-2\\).",
"<i>In Desmos, set \\(d=-10\\), add sliders \\(a<0,b\\) with \\(c=-4a-2b\\), and watch \\(b/a\\) never exceed \\(-2\\) while \\(f(0)\\ge0\\).</i>"
],
"ansText": "−2",
"tag": "Example",
"ans": -2.0
}
],
"pr": [
{
"text": "Triangle \\(ABC\\) is similar to triangle \\(DEF\\), where \\(AB\\) corresponds to \\(DE\\). If \\(AB=6\\), \\(DE=15\\), and the area of triangle \\(ABC\\) is 20, what is the area of triangle \\(DEF\\)?",
"steps": [
"The scale factor from \\(ABC\\) to \\(DEF\\) is \\(\\tfrac{15}{6}=2.5\\).",
"Areas scale by the <b>square</b> of the factor: \\(2.5^2=6.25\\).",
"\\(20\\times6.25=125\\). <i>(Desmos is just a calculator here — the idea is by hand.)</i>"
],
"ans": 125,
"ansText": "125",
"tag": "Hard"
},
{
"text": "In the equation \\(\\sin(x^\\circ)=\\cos(32^\\circ)\\), \\(0<x<90\\). What is the value of \\(x\\)?",
"steps": [
"Complementary angles: \\(\\sin(x^\\circ)=\\cos(90^\\circ-x^\\circ)\\).",
"So \\(90-x=32\\Rightarrow x=58\\).",
"<i>Desmos check (degree mode): <code>sin(58)</code> and <code>cos(32)</code> both give 0.848.</i>"
],
"ans": 58,
"ansText": "58",
"tag": "Hard"
},
{
"text": "Data set A is \\(10,10,10,10,10\\). Data set B is \\(6,8,10,12,14\\). Which statement is true?",
"choices": [
"The standard deviation of A is greater than that of B.",
"The standard deviation of A is less than that of B.",
"The standard deviations are equal.",
"The means are different."
],
"ansIdx": 1,
"steps": [
"Standard deviation measures spread from the mean. Both means are 10.",
"Set A has no spread at all (SD = 0); set B is spread out, so its SD is larger.",
"<i>No calculation needed — SAT SD questions are conceptual.</i>"
],
"ansText": "B) SD of A is less",
"tag": "Hard"
},
{
"text": "A right circular cylinder has a radius of 3 and a volume of \\(72\\pi\\). What is its height?",
"steps": [
"\\(V=\\pi r^2h\\) (it’s on the reference sheet).",
"\\(72\\pi=\\pi\\cdot9\\cdot h\\Rightarrow h=8\\)."
],
"ans": 8,
"ansText": "8",
"tag": "Hard"
}
]
}
};
window.DG_QUIZ = [
{
"title": "Table Regressions",
"d": "Easy",
"text": "The graph of the linear function \\(f\\) contains the points \\((3,4)\\) and \\((7,16)\\). Which equation defines \\(f\\)?",
"steps": [
"Type <code>table</code> and enter the points \\((3,4)\\) and \\((7,16)\\).",
"On a new line add a linear regression: <code>y_1 ~ m x_1 + b</code>.",
"Desmos returns \\(m=3,\\; b=-5\\), so \\(f(x)=3x-5\\)."
],
"ansText": "C) \\(f(x)=3x-5\\)",
"choices": [
"\\(f(x)=3x+1\\)",
"\\(f(x)=4x-8\\)",
"\\(f(x)=3x-5\\)",
"\\(f(x)=3x+9\\)"
],
"ansIdx": 2
},
{
"title": "Intercepts of a function",
"d": "Easy",
"text": "\\(f(x)=x^2-6x+9\\). Its graph has x‑intercept \\((a,0)\\) and y‑intercept \\((0,b)\\). Find \\(a+b\\).",
"steps": [
"Type <code>f(x)=x^2-6x+9</code>.",
"Click the curve: x-intercept \\((3,0)\\Rightarrow a=3\\); y-intercept \\((0,9)\\Rightarrow b=9\\).",
"\\(a+b=3+9=12\\)."
],
"ansText": "C) 12",
"choices": [
"6",
"9",
"12",
"15"
],
"ansIdx": 2
},
{
"title": "Solving for x given y",
"d": "Easy",
"text": "A plumber charges \\(y=40x+75\\) dollars for \\(x\\) hours. For one job the total was \\$200. How many hours did the job last?",
"steps": [
"Type <code>y=40x+75</code> and <code>y=200</code>.",
"Click the intersection → \\(x=3.125\\). Enter the decimal in full: 3.125.",
"<i>By hand: \\(40x=125\\Rightarrow x=3.125\\).</i>"
],
"ansText": "3.125",
"ans": 3.125
},
{
"title": "Polynomial Intersections",
"d": "Medium",
"text": "\\(f(x)=(x+2)(x-1)(x-5)\\). For how many values of \\(x\\) does \\(f(x)=-10\\)?",
"steps": [
"Type <code>y=(x+2)(x-1)(x-5)</code> and <code>y=-10</code>.",
"Count the intersection dots. The cubic rises to a local max ≈ 12.6, drops to a local min ≈ −20.7, then rises again.",
"The line \\(y=-10\\) sits between those levels, so it crosses the curve three times."
],
"ansText": "C) Three",
"choices": [
"One",
"Two",
"Three",
"Four"
],
"ansIdx": 2
},
{
"title": "Vertical & Horizontal Translations",
"d": "Medium",
"text": "The line \\(f\\) passes through \\((-2,0)\\) and \\((0,1)\\). \\(g(x)=f(x-4)-3\\). The graph of \\(g\\) with the x‑ and y‑axes encloses a triangle. What is its area?",
"steps": [
"From the two points, \\(f(x)=\\tfrac12x+1\\). Type <code>f(x)=0.5x+1</code> then <code>g(x)=f(x-4)-3</code> (Desmos draws \\(g(x)=\\tfrac12x-4\\)).",
"Click \\(g\\)'s intercepts: \\((8,0)\\) and \\((0,-4)\\) — the legs are 8 and 4.",
"Area \\(=\\tfrac12\\cdot8\\cdot4=16\\)."
],
"ansText": "B) 16",
"choices": [
"12",
"16",
"18",
"32"
],
"ansIdx": 1
},
{
"title": "System of Equations",
"d": "Easy",
"text": "The solution to \\(y=2x-5,\\; y=-x+7\\) is \\((x,y)\\). What is \\(x+y\\)?",
"steps": [
"Type both lines; click the intersection → \\((4,3)\\).",
"\\(x+y=4+3=7\\)."
],
"ansText": "7",
"ans": 7.0
},
{
"title": "Number of Solutions",
"d": "Easy",
"text": "How many solutions does \\(4(2x-3)+5=8x+1\\) have?",
"steps": [
"Type <code>y=4(2x-3)+5</code> and <code>y=8x+1</code>.",
"The left side simplifies to \\(8x-7\\); both lines have slope 8 but different intercepts → parallel, never meeting."
],
"ansText": "C) Zero",
"choices": [
"Exactly one",
"Exactly two",
"Zero",
"Infinitely many"
],
"ansIdx": 2
},
{
"title": "Quadratic & Horizontal Line (tangent)",
"d": "Medium",
"text": "The line \\(y=k\\) and the parabola \\(y=x^2-8x+3\\) intersect at exactly one point. What is \\(k\\)?",
"steps": [
"Type <code>y=x^2-8x+3</code> and <code>y=k</code> with a slider \\(k\\).",
"Lower \\(k\\) until the line just touches the parabola once — that's the vertex.",
"Click the vertex → \\((4,-13)\\), so \\(k=-13\\)."
],
"ansText": "−13",
"ans": -13.0
},
{
"title": "Single Variable Equations",
"d": "Medium",
"text": "Solve \\(5\\sqrt{x-3}-2\\sqrt{x-3}=12\\).",
"steps": [
"Type <code>y=5sqrt(x-3)-2sqrt(x-3)</code> and <code>y=12</code>.",
"Click the intersection → \\(x=19\\). <i>(By hand: \\(3\\sqrt{x-3}=12\\Rightarrow x-3=16\\).)</i>"
],
"ansText": "19",
"ans": 19.0
},
{
"title": "Single Variable with a Constant",
"d": "Medium",
"text": "In \\(x^2+2cx=24c^2\\) (\\(c>0\\)), which expression is one possible value of \\(x\\)?",
"steps": [
"Type <code>y=x^2+2cx</code> and <code>y=24c^2</code> with a slider \\(c\\); set \\(c=1\\).",
"The intersections are at \\(x=-6\\) and \\(x=4\\) — i.e. \\(-6c\\) and \\(4c\\). Only \\(4c\\) is listed.",
"<i>Factor: \\((x+6c)(x-4c)=0\\).</i>"
],
"ansText": "C) \\(4c\\)",
"choices": [
"\\(6c\\)",
"\\(-8c\\)",
"\\(4c\\)",
"\\(-24c\\)"
],
"ansIdx": 2
},
{
"title": "Lines in Terms of Real Numbers",
"d": "Hard",
"text": "\\(3x+4y=12\\) and \\(6x+8y=24\\). For each real \\(r\\), which point lies on each equation?",
"steps": [
"Type both equations — they draw the same line.",
"Type each choice as a point with a slider \\(r\\) and drag; only choice B stays on the line.",
"<i>Set \\(x=r\\Rightarrow y=\\tfrac{12-3r}{4}=-\\tfrac{3r}{4}+3\\).</i>"
],
"ansText": "B) \\((r,-\\tfrac{3r}{4}+3)\\)",
"choices": [
"\\((r,\\;\\tfrac{4r}{3}+3)\\)",
"\\((r,\\;-\\tfrac{3r}{4}+3)\\)",
"\\((4r,\\;3r+3)\\)",
"\\((-\\tfrac{4r}{3}+4,\\;3r)\\)"
],
"ansIdx": 1
},
{
"title": "Systems of Inequalities",
"d": "Hard",
"text": "Seedlings cover 2 ft² each, mature plants 1 ft² each, total ≥ 70 ft². Each seedling shades ≤ 2 mature plants, but 5 seedlings shade none, so mature plants ≤ twice the remaining seedlings. Minimum number of seedlings?",
"steps": [
"Let \\(x=\\) seedlings, \\(y=\\) mature plants. Coverage: <code>2x+y&gt;=70</code>; shading: <code>y&lt;=2(x-5)</code>; and <code>y&gt;=0</code>.",
"Type all three; the left-most point of the overlap gives the fewest seedlings.",
"That edge: \\(2x+2(x-5)=70\\Rightarrow 4x=80\\Rightarrow x=20\\)."
],
"ansText": "B) 20",
"choices": [
"15",
"20",
"30",
"35"
],
"ansIdx": 1
},
{
"title": "Equivalent Expressions",
"d": "Medium",
"text": "Which expression equals \\(\\dfrac{3}{x+2}+\\dfrac{4}{x-2}\\) (\\(x\\ne\\pm2\\))?",
"steps": [
"Type <code>y=3/(x+2)+4/(x-2)</code> and each answer choice.",
"The graph that overlaps perfectly is \\(\\dfrac{7x+2}{x^2-4}\\). <i>(Common denominator: \\(3(x-2)+4(x+2)=7x+2\\).)</i>"
],
"ansText": "C) \\(\\dfrac{7x+2}{x^2-4}\\)",
"choices": [
"\\(\\dfrac{7x+8}{x^2-4}\\)",
"\\(\\dfrac{7}{2x}\\)",
"\\(\\dfrac{7x+2}{x^2-4}\\)",
"\\(\\dfrac{7x+14}{x^2+4}\\)"
],
"ansIdx": 2
},
{
"title": "Equivalent Expressions with y",
"d": "Medium",
"text": "Which expression equals \\((x+3y)^2-(x-2y)^2\\)?",
"steps": [
"Fix \\(y\\): type <code>Y=1</code>, then <code>y=(x+3Y)^2-(x-2Y)^2</code> — it graphs the line \\(10x+5\\).",
"Test each choice with \\(Y=1\\); only \\(10xy+5y^2\\) gives \\(10x+5\\).",
"<i>Expand: \\((x^2+6xy+9y^2)-(x^2-4xy+4y^2)=10xy+5y^2\\).</i>"
],
"ansText": "C) \\(10xy+5y^2\\)",
"choices": [
"\\(2x^2+2xy+13y^2\\)",
"\\(10xy+13y^2\\)",
"\\(10xy+5y^2\\)",
"\\(2xy+5y^2\\)"
],
"ansIdx": 2
},
{
"title": "Custom Regressions",
"d": "Hard",
"text": "\\(g(x)=\\dfrac{f(x)}{x+2}\\), \\(f\\) quadratic, y‑intercept of \\(f\\) is \\((0,10)\\), and \\(g\\) passes through \\((1,5)\\) and \\((4,7)\\). Find \\(g(3)\\).",
"steps": [
"\\(f(0)=10\\) fixes the constant term \\(c=10\\), so \\(f(x)=ax^2+bx+10\\). Type <code>table</code> with \\((1,5)\\) and \\((4,7)\\).",
"Fit the rational form: <code>y_1 ~ (a x_1^2 + b x_1 + 10)/(x_1+2)</code> → \\(a=1,\\;b=4\\).",
"So \\(f(x)=x^2+4x+10\\) and \\(g(3)=\\dfrac{9+12+10}{5}=\\dfrac{31}{5}=6.2\\)."
],
"ansText": "6.2  (= 31/5)",
"ans": 6.2
},
{
"title": "Infinite Solution Regressions",
"d": "Hard",
"text": "\\(ax^2+c=(2x+b)(x-3)-(x-1)^2\\) is true for all \\(x\\). Find \\(a+b+c\\).",
"steps": [
"Match the forms over samples: <code>a x_1^2 + c ~ (2x_1+b)(x_1-3)-(x_1-1)^2</code>.",
"On the next line type <code>x_1=[1...5]</code>.",
"Desmos returns \\(a=1,\\;b=4,\\;c=-13\\), so \\(a+b+c=-8\\)."
],
"ansText": "−8",
"ans": -8.0
},
{
"title": "System of 1 Equation & 1 Inequality",
"d": "Hard",
"text": "\\(f(x)=a|x-b|-6|x-b|+3\\). Its graph passes through \\((5,3)\\), and \\(f(8)>3\\). Which could be \\(a+b\\)?",
"steps": [
"Simplify: \\(f(x)=(a-6)|x-b|+3\\). Type <code>y=a*abs(x-b)-6abs(x-b)+3</code> with sliders a, b and the point <code>(5,3)</code>.",
"Passing through \\((5,3)\\) forces the vertex to sit at \\(x=5\\), so \\(b=5\\). Then \\(f(8)>3\\) needs \\(a-6>0\\), i.e. \\(a>6\\).",
"So \\(a+b>11\\); the only choice above 11 is 14 (e.g. \\(a=9,b=5\\))."
],
"ansText": "D) 14",
"choices": [
"5",
"8",
"11",
"14"
],
"ansIdx": 3
},
{
"title": "Exponent Rules",
"d": "Medium",
"text": "\\(\\dfrac{a^{-1/3}\\cdot a^{k}}{a^{2}}=a^{-5/6}\\), with \\(a>1\\). Find \\(k\\).",
"steps": [
"Match exponents with a regression: <code>(y_1^(-1/3) * y_1^k)/y_1^2 ~ y_1^(-5/6)</code>, then <code>y_1=[2...6]</code> → \\(k=1.5\\).",
"<i>By hand: \\(-\\tfrac13+k-2=-\\tfrac56\\Rightarrow k=\\tfrac32\\).</i>"
],
"ansText": "1.5  (= 3/2)",
"ans": 1.5
},
{
"title": "Factored Form",
"d": "Medium",
"text": "\\(f(x)=ax^2+bx+c\\) has solutions \\(x=1\\) and \\(x=-7\\). If \\(a\\) is an integer greater than 1, what is the least possible value of \\(a+b\\)?",
"steps": [
"With roots 1 and \\(-7\\), \\(f(x)=a(x-1)(x+7)=ax^2+6ax-7a\\), so \\(b=6a\\).",
"\\(a+b=7a\\); the smallest integer \\(a>1\\) is 2 → \\(a+b=14\\)."
],
"ansText": "14",
"ans": 14.0
},
{
"title": "Integer Factors",
"d": "Hard",
"text": "\\(9x^2-ax-44=(bx+c)(x+d)\\) with \\(b,c,d\\) integers. Which must be an integer?",
"steps": [
"Match over samples: <code>9x_1^2 - a x_1 - 44 ~ (b x_1 + c)(x_1 + d)</code>, then <code>x_1=[1...5]</code> → \\(b=9\\).",
"The x-coefficient gives \\(a=-(9d+c)\\), so \\(\\dfrac{a+c}{b}=\\dfrac{-9d}{9}=-d\\), always an integer."
],
"ansText": "C) \\(\\dfrac{a+c}{b}\\)",
"choices": [
"\\(\\dfrac{a}{b}\\)",
"\\(\\dfrac{a}{d}\\)",
"\\(\\dfrac{a+c}{b}\\)",
"\\(\\dfrac{a}{c}\\)"
],
"ansIdx": 2
},
{
"title": "In Terms Of",
"d": "Hard",
"text": "\\(\\dfrac{6}{p}=\\dfrac{4}{q}+\\dfrac{4}{r}-\\dfrac{4}{s}\\) with \\(p,q,r,s\\) positive. Which equals \\(s\\)?",
"steps": [
"Add sliders \\(p,q,r\\) with chosen values. Solve for \\(s\\) by graphing <code>y=6/p</code> and <code>y=4/q+4/r-4/x</code> (s is x); click the intersection.",
"Compare to each choice numerically — <code>2pqr/(2pq+2pr-3qr)</code> matches.",
"<i>Isolate: \\(\\tfrac{4}{s}=\\tfrac{4}{q}+\\tfrac{4}{r}-\\tfrac{6}{p}\\Rightarrow s=\\tfrac{2pqr}{2pq+2pr-3qr}\\).</i>"
],
"ansText": "B) \\(s=\\dfrac{2pqr}{2pq+2pr-3qr}\\)",
"choices": [
"\\(s=q+r-p\\)",
"\\(s=\\dfrac{2pqr}{2pq+2pr-3qr}\\)",
"\\(s=\\dfrac{2pq+2pr-3qr}{2pqr}\\)",
"\\(s=\\dfrac{2pqr}{3qr-2pq-2pr}\\)"
],
"ansIdx": 1
},
{
"title": "Percentages",
"d": "Medium",
"text": "Sophomores \\(=120\\%\\) of freshmen; freshmen \\(=90\\%\\) of juniors. Sophomores are \\(p\\%\\) more than juniors. Find \\(p\\).",
"steps": [
"Let juniors \\(=100\\). Type <code>f=90% of 100</code> → 90, then <code>120% of f</code> → 108.",
"108 is 8 more than 100 → \\(8\\%\\)."
],
"ansText": "8",
"ans": 8.0
},
{
"title": "Mean, Median, Range",
"d": "Easy",
"text": "Data set: \\(3,5,8,8,11,13\\). Which equal 8?  I. mean  II. median  III. range",
"steps": [
"Type <code>mean([3,5,8,8,11,13])</code> → 8 ✔ and <code>median([3,5,8,8,11,13])</code> → 8 ✔.",
"Type <code>max([3,5,8,8,11,13])-min([3,5,8,8,11,13])</code> → 10 ✗ (the range).",
"So I and II only."
],
"ansText": "B) I and II only",
"choices": [
"I only",
"I and II only",
"II and III only",
"I, II, and III"
],
"ansIdx": 1
},
{
"title": "Mean of a Data Set",
"d": "Medium",
"text": "Seven days: \\(44,47,52,55,48,51,53\\). Adding an 8th day makes the mean of all 8 exactly 3 greater than the mean of the 7. How many visitors on day 8?",
"steps": [
"The mean of the 7 is \\(\\tfrac{350}{7}=50\\) (type <code>mean([44,47,52,55,48,51,53])</code>), so the new mean is 53.",
"Type <code>mean([44,47,52,55,48,51,53,x_1]) ~ 53</code> → \\(x_1=74\\). <i>(Or \\(53\\times8-350=74\\).)</i>"
],
"ansText": "74",
"ans": 74.0
},
{
"title": "Sine of a Special Angle",
"d": "Easy",
"text": "What is \\(\\sin\\!\\left(\\dfrac{7\\pi}{6}\\right)\\)?",
"steps": [
"In radian mode type <code>sin((7π)/6)</code> → \\(-0.5\\). <i>(\\(\\tfrac{7\\pi}{6}=210^\\circ\\); in degree mode type <code>sin(210)</code>.)</i>"
],
"ansText": "B) \\(-\\tfrac12\\)",
"choices": [
"\\(-\\dfrac{\\sqrt3}{2}\\)",
"\\(-\\dfrac12\\)",
"\\(\\dfrac12\\)",
"\\(\\dfrac{\\sqrt3}{2}\\)"
],
"ansIdx": 1
},
{
"title": "Radius of a Circle",
"d": "Medium",
"text": "\\(4x^2+40x+4y^2-16y=28\\) is a circle. What is its radius?",
"steps": [
"Type <code>4x^2+40x+4y^2-16y=28</code>; Desmos draws the circle.",
"The top and bottom grey endpoints are 12 apart → diameter 12 → radius 6.",
"<i>By hand: ÷4 then complete the square → \\((x+5)^2+(y-2)^2=36\\).</i>"
],
"ansText": "B) 6",
"choices": [
"\\(\\sqrt{29}\\)",
"6",
"12",
"36"
],
"ansIdx": 1
},
{
"title": "The Ultimate Regression Problem",
"d": "Expert",
"text": "\\(f(x)=\\dfrac{ax^2+bx+c}{2x+d}\\) has a vertical asymptote at \\(x=5\\) and an x‑intercept at \\((2,0)\\). The parabola \\(y=ax^2+bx+c\\) opens downward and \\(f(0)\\ge0\\). What is the greatest possible value of \\(\\dfrac{b}{a}\\)?",
"steps": [
"Vertical asymptote \\(x=5\\): the denominator is 0 there, \\(2(5)+d=0\\Rightarrow d=-10\\).",
"x‑intercept at \\(x=2\\): the numerator is 0 there, \\(4a+2b+c=0\\), so \\(c=-4a-2b\\).",
"\\(f(0)=\\dfrac{c}{-10}\\ge0\\Rightarrow c\\le0\\Rightarrow -4a-2b\\le0\\Rightarrow 2a+b\\ge0\\).",
"“Opens downward” means \\(a<0\\); dividing \\(2a+b\\ge0\\) by the negative \\(a\\) flips the sign: \\(\\dfrac{b}{a}\\le-2\\). The greatest value is \\(-2\\).",
"<i>In Desmos, set \\(d=-10\\), add sliders \\(a<0,b\\) with \\(c=-4a-2b\\), and watch \\(b/a\\) never exceed \\(-2\\) while \\(f(0)\\ge0\\).</i>"
],
"ansText": "−2",
"ans": -2.0
}
];
