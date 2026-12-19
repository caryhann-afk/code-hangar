# Lesson 25: A Mini Stabilizer 🎯

## 🎯 What you'll learn

The pilot wants the drone to hover at **50 meters**, but it's at **30**. By the end of this lesson, you'll write the math that brings it smoothly up to the target, step by step:

```text
Step 1: 38.0 m
Step 2: 42.8 m
Step 3: 45.7 m
Step 4: 47.4 m
Step 5: 48.4 m
```

That math is called a **controller**, and it's how every drone holds still in the wind. It's surprisingly short: three lines inside a loop.

The plan:

1. Work out the **error**: how far off the drone is.
2. Learn the **P controller**: correct a fraction of the error each time.
3. Step through two trips around the controller loop.
4. Write the controller in small steps.
5. Write the full altitude hold, then see what too much correction does.

---

## The problem: you can't just jump to the target

Why not just set the altitude to 50? Because a real drone can't teleport. It changes altitude by spinning its motors faster or slower, and it's being pushed around by wind the whole time.

So many times a second, the flight controller asks: **"How far off am I right now?"** and nudges the motors by **just the right amount**. Too little, and it's sluggish. Too much, and it overshoots and wobbles.

---

## Error: how far off are we?

The **target** is where the drone should be (50). The **current** value is where it is (30). The difference is the **error**:

```c
double error = target - current;
```

→ "error is target minus current": 50 − 30 = **20 meters too low**.

- Error is **positive**: the drone is too low, so climb.
- Error is **negative**: too high, so descend.
- Error is **zero**: right on target. Do nothing.

```quiz
Target is 50 m and the drone is at 58 m. What's the error?
- 8
* -8
- 108
- 58
? Right! error = target - current = 50 - 58 = -8. Negative means the drone is too high, so it should descend.
```

---

## The P controller: close a fraction of the gap

The simplest smart move: each time around the loop, close a **fraction** of the gap.

```c
double kp = 0.4;
double correction = kp * error;
current = current + correction;
```

→ "The correction is 0.4 times the error. Add it to where we are."

`kp` is called the **gain**. With `kp = 0.4`, the drone closes **40%** of the remaining gap on every trip.

- Far from the target, the error is big, so the correction is big.
- Close to the target, the error is small, so it eases in gently.

This is called a **P controller**. P stands for **proportional**: the correction is in proportion to the error.

---

## 🎯 Goal: two trips around the loop

Let's watch the controller run for two steps, from 30 toward 50, with `kp = 0.4`. We want:

```text
Step 1: 38.0 m
Step 2: 42.8 m
```

The plan in plain English:

1. **For** each step from 1 to 2:
    - work out the error (target minus current)
    - add `kp` times the error to `current`
    - show the step and the altitude

## Step through it 👣

Tap **Next**.

```walk
double target = 50.0;
double current = 30.0;
double kp = 0.4;
for (int step = 1; step <= 2; step++) {
    double error = target - current;
    current = current + kp * error;
    printf("Step %d: %.1f m\n", step, current);
}
===
1 | The goal: 50 m. | target = 50 |
2 | Where the drone is now: 30 m. | target = 50, current = 30 |
3 | The gain: close 40% of the gap each step. | target = 50, current = 30, kp = 0.4 |
4 | Step 1. Is 1 <= 2? Yes. | current = 30, step = 1 |
5 | Error: 50 − 30 = 20 m too low. | current = 30, error = 20, step = 1 |
6 | Correction: 0.4 × 20 = 8. Climb 8: 30 + 8 = 38. | current = 38, error = 20, step = 1 |
7 | Show it. | current = 38, step = 1 | Step 1: 38.0 m
4 | Step 2. Is 2 <= 2? Yes. | current = 38, step = 2 | Step 1: 38.0 m
5 | Error: 50 − 38 = 12. Smaller, because we're closer. | current = 38, error = 12, step = 2 | Step 1: 38.0 m
6 | Correction: 0.4 × 12 = 4.8. A gentler climb: 38 + 4.8 = 42.8. | current = 42.8, error = 12, step = 2 | Step 1: 38.0 m
7 | Show it. | current = 42.8, step = 2 | Step 1: 38.0 m\nStep 2: 42.8 m
4 | Step 3. Is 3 <= 2? No. Done. | current = 42.8 | Step 1: 38.0 m\nStep 2: 42.8 m
```

Each step climbs less than the one before, so the drone eases into the target instead of slamming into it.

---

## 🎯 Your turn, step 1: one correction ✍️

No loop yet. Just one trip's worth of math.

```write
The target is 10 and the drone is at 0, with `kp = 0.5`. Do one correction and show the result. The screen should show `5.0`.

1. `double error = target - current;`
2. `current = current + kp * error;`
3. `printf("%.1f\n", current);`
=== starter
#include <stdio.h>

int main(void) {
    double target = 10.0;
    double current = 0.0;
    double kp = 0.5;

    return 0;
}
=== expected
5.0
=== solution
#include <stdio.h>

int main(void) {
    double target = 10.0;
    double current = 0.0;
    double kp = 0.5;
    double error = target - current;
    current = current + kp * error;
    printf("%.1f\n", current);

    return 0;
}
```

---

## 🎯 Your turn, step 2: put it in a loop ✍️

Same numbers, but repeat the correction 3 times.

```write
Wrap the correction in a `for` loop where `step` goes from 1 to 3, and show the altitude each time. The screen should show `5.0`, `7.5`, then `8.8`.

1. `for (int step = 1; step <= 3; step++) {`
2. Inside: `double error = target - current;`
3. Inside: `current = current + kp * error;`
4. Inside: `printf("%.1f\n", current);`
5. Close the loop with `}`
=== starter
#include <stdio.h>

int main(void) {
    double target = 10.0;
    double current = 0.0;
    double kp = 0.5;

    return 0;
}
=== expected
5.0
7.5
8.8
=== solution
#include <stdio.h>

int main(void) {
    double target = 10.0;
    double current = 0.0;
    double kp = 0.5;
    for (int step = 1; step <= 3; step++) {
        double error = target - current;
        current = current + kp * error;
        printf("%.1f\n", current);
    }

    return 0;
}
```

(8.75 shows as 8.8 because `%.1f` rounds to one decimal place.) The challenge is this, with different numbers and `Step %d:` in front.

---

## Find the bug 🐛

This controller flies the drone *away* from the target. Which line is wrong?

```bug
double target = 50.0;
double current = 30.0;
!double error = current - target;
current = current + kp * error;
? The error is backward. It must be target - current, so a drone that's too low gets a positive error and climbs.
```

## Fill in the blanks ✏️

One trip around the P controller loop.

```blanks
double error = [[target]] - current;
double correction = [[kp]] * error;
current = current [[+]] correction;
```

---

## Too strong? It wobbles 〰️

What if the gain is too big? Try `kp = 1.6`: each step corrects 160% of the gap, so it **overshoots**, then overcorrects the other way.

Run this and watch it bounce above and below 50:

```try
#include <stdio.h>

int main(void) {
    double target = 50.0;
    double current = 30.0;
    double kp = 1.6;
    for (int step = 1; step <= 6; step++) {
        double error = target - current;
        current = current + kp * error;
        printf("Step %d: %.1f m\n", step, current);
    }
    return 0;
}
```

Now change `kp` to `0.4`, then `0.9`, then `2.2`. Small gains are slow. Big gains wobble. Above 2.0 it gets **worse** every step. On a real drone, that wobble is exactly what a badly tuned drone looks like in the air.

---

## Quick check

```quiz
A drone shakes back and forth around its target. What's the most likely problem?
- The gain is too small
* The gain is too big, so it keeps overshooting
- The target is negative
- The error is zero
? Correct! Too much gain overcorrects, so the drone shoots past the target, then overcorrects back. Turning the gain down calms it.
```

---

## What about the I and D?

Real drones use a **PID controller**. You just built the P. The other two parts:

- **I (integral):** keeps track of error that hangs around. If a steady wind keeps the drone slightly off, the I part slowly builds up extra push until the error is gone.
- **D (derivative):** watches how fast the error is changing, and brakes early so the drone doesn't overshoot. Like easing off the gas as you roll up to a stop sign.

PX4 and ArduPilot run PID controllers for roll, pitch, yaw, and altitude, many times a second. Choosing the gains is called **tuning**. In PX4, one of those gains is a setting named `MC_ROLLRATE_P`. In ArduPilot, it's `ATC_RAT_RLL_P`. Both are a `kp`, just like yours.

---

## What about the I and D?

Real drones use a **PID controller**. You just built the P. The other two parts:

- **I (integral):** keeps track of error that hangs around. Notice that a P controller keeps getting closer to the target but never quite lands on it. If a steady wind keeps the drone slightly off, the I part slowly builds up extra push until the error is gone.
- **D (derivative):** watches how fast the error is changing, and brakes early so the drone doesn't overshoot. Like easing off the gas as you roll up to a stop sign.

PX4 and ArduPilot run PID controllers for roll, pitch, yaw, and altitude, many times a second. Choosing the gains is called **tuning**. In PX4, one of those gains is a setting named `MC_ROLLRATE_P`. In ArduPilot, it's `ATC_RAT_RLL_P`. Both are a `kp`, just like yours.

---

## Exercise: altitude hold 🎯

The drone is at 30 m and should hold 50 m. Use a P controller with `kp = 0.4` for 5 steps. The output must be exactly:

```expected
Step 1: 38.0 m
Step 2: 42.8 m
Step 3: 45.7 m
Step 4: 47.4 m
Step 5: 48.4 m
```

**How:**

1. The starter has `target`, `current`, and `kp` set up.
2. Write a `for` loop where `step` goes from 1 to 5.
3. Inside: work out `double error = target - current;`, then `current = current + kp * error;`.
4. Still inside, display it with `"Step %d: %.1f m\n"`.

Notice it never quite reaches 50. That small leftover gap is exactly the problem the I part of PID fixes.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 25 complete! 🎉

What you learned:

- **Error** = target − current. Positive means too low; negative means too high.
- A **P controller** corrects by **gain × error** each trip around the loop.
- Small gains are slow. Big gains **overshoot** and wobble.
- **PID** adds I (fixes leftover error) and D (brakes early). Choosing gains is **tuning**.

Match them up:

```match
error = Target minus current
kp = The gain: how strongly to correct
overshoot = Going past the target
I = Fixes error that hangs around
D = Brakes early to stop overshoot
tuning = Choosing the gains
```

**Next up:** the final C lesson, a flight-log analyzer that puts everything together.
