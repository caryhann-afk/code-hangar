# Lesson 25: A Mini Stabilizer 🎯

How does a drone hold perfectly still in the air, even when the wind pushes it? It doesn't guess. Many times a second it measures how far off it is, and corrects by just the right amount. The math behind that is called a **controller**, and you're going to build one.

By the end of this lesson, you'll:

- work out the **error** between where the drone is and where it should be
- correct it with a **P controller**
- see why the correction can't be too strong, and what the I and D in "PID" add

---

## Error: how far off are we?

Say the pilot wants the drone to hover at **50 meters**, but it's at **30**.

The **target** is 50. The **current** value is 30. The difference is the **error**:

```c
double error = target - current;
// 50 - 30 = 20 meters too low
```

- Error is **positive**: the drone is too low, so climb.
- Error is **negative**: too high, so descend.
- Error is **zero**: right on target. Do nothing.

---

## Quick check

```quiz
Target is 50 m and the drone is at 58 m. What's the error?
- 8
* -8
- 108
- 58
? Right! error = target - current = 50 - 58 = -8. Negative means the drone is too high, so it should descend.
```

---

## The P controller: correct a fraction of the error

The simplest smart move: each time around the loop, close a **fraction** of the gap.

```c
double kp = 0.4;
double correction = kp * error;
current = current + correction;
```

`kp` is called the **gain**. With `kp = 0.4`, the drone closes 40% of the remaining gap on every trip.

- Far from the target, the error is big, so the correction is big.
- Close to the target, the error is small, so it eases in gently.

This is called a **P controller**. P stands for **proportional**: the correction is in proportion to the error.

---

## Predict it 🔮

Target 10, starting at 0, gain 0.5. Each step closes half the gap.

```predict
#include <stdio.h>

int main(void) {
    double target = 10.0;
    double current = 0.0;
    double kp = 0.5;
    for (int step = 1; step <= 3; step++) {
        double error = target - current;
        current = current + kp * error;
        printf("%.2f\n", current);
    }
    return 0;
}
===
5.00
7.50
8.75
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

## Find the bug 🐛

This controller flies the drone *away* from the target. Which line is wrong?

```bug
double target = 50.0;
double current = 30.0;
!double error = current - target;
current = current + kp * error;
? The error is backward. It must be target - current, so a drone that's too low gets a positive error and climbs.
```

---

## Fill in the blanks ✏️

One trip around the P controller loop.

```blanks
double error = [[target]] - current;
double correction = [[kp]] * error;
current = current [[+]] correction;
```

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

---

## Lesson 25 complete! 🎉

New words:

- **Error:** target minus current. How far off you are.
- **Gain (`kp`):** how strongly the controller corrects.
- **P controller:** correction = gain × error.
- **Overshoot:** going past the target because the correction was too big.
- **PID:** proportional, integral, derivative. The controller real drones use.
- **Tuning:** choosing the gains.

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
