# Lesson 16: Strings 🔤

## 🎯 What you'll learn

Every drone in a fleet has a name. By the end of this lesson, you'll write a program that reads a drone's name, then tells you how many letters it has:

```text
Drone name Falcon1 has 7 characters
```

You've **shown** text since Lesson 1, but you've never **kept** text in a box. In C, a piece of text is called a **string**, and it's really just an array (Lesson 15) with one letter in each box.

The plan:

1. Store text in a `char` array.
2. Learn about the invisible end marker, `\0`.
3. Read a word with `scanf`.
4. Meet `strlen` and the other string tools.
5. Write small string programs, then the challenge.

---

## The problem: numbers only, so far

Every box you've made holds a number: `int`, `double`, or a single `char` like `'Y'`.

But a drone name like `Falcon1` is **7** characters. One `char` box holds only one. You need a **row** of `char` boxes. You already know how to make a row: an array.

---

## A string is an array of characters

```c
char drone_name[10] = "Falcon1";
```

→ "Make a row of **10** `char` boxes named `drone_name`, and fill the start with the letters of Falcon1."

- **Double quotes** make a string: `"Falcon1"`. (Single quotes, `'F'`, are just one `char`.)
- To show a string, use the placeholder **`%s`** (s for string):

```c
printf("Drone name: %s\n", drone_name);
```

That shows `Drone name: Falcon1`.

---

## The secret end marker

The array has 10 boxes, but the name only uses 7. How does `printf` know where the name ends?

C sneaks in a special invisible character right after the last letter: **`\0`**, the **null character**. Its value is 0.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8–9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Char | F | a | l | c | o | n | 1 | \0 | (unused) |

Every string tool reads letters until it hits `\0`, then stops.

**Important:** the array needs room for the `\0`. A 7-letter word needs at least **8** boxes.

```quiz
What's the smallest array that can hold the string "cats"?
- `char word[4];`
* `char word[5];`
- `char word[3];`
- Any size works
? Correct! "cats" is 4 letters plus the hidden \0 at the end, so it needs 5 boxes.
```

---

## Reading a word with scanf

To read one word typed in, use `%s` with `scanf`:

```c
char drone_name[16];
scanf("%15s", drone_name);
```

→ "Read one word, at most 15 letters, into `drone_name`."

Two things are different from reading a number:

- **No `&`.** An array's name already tells `scanf` where it lives in memory. (Lesson 17, on pointers, explains why.)
- **`%15s` instead of `%s`.** The 15 means "read at most 15 characters," leaving 1 box for the `\0` in a 16-box array. Without it, a really long name could spill past the end of the array.

`%s` stops at the first space, so it reads **one word** at a time.

## 🎯 Your turn, step 1: read and greet ✍️

The input for this one is `Kestrel`.

```write input=Kestrel
Read a name and greet it, so the screen shows `Hi, Kestrel!`

1. `char name[16];`
2. `scanf("%15s", name);` (no `&`)
3. `printf("Hi, %s!\n", name);`
=== starter
#include <stdio.h>

int main(void) {

    return 0;
}
=== expected
Hi, Kestrel!
=== solution
#include <stdio.h>

int main(void) {
    char name[16];
    scanf("%15s", name);
    printf("Hi, %s!\n", name);

    return 0;
}
```

---

## 🆕 Meet the words: `strlen`, `strcpy`, `strcmp`

- **What they mean:** **str**ing **len**gth, **str**ing **c**o**py**, and **str**ing **c**o**mp**are. C names are short because of the tiny computers of the 1970s.
- **Kind of word:** library tools, like `printf`. They live in a different toolbox, `string.h`, so you borrow them by adding `#include <string.h>` at the top.
- **Why they exist:** C can't measure, copy, or compare a whole string with `=` or `==` the way it does with numbers. These tools do it letter by letter for you.

The one you need for the challenge is **`strlen`**. It counts the letters, not counting the `\0`:

```c
char word[20] = "hover";
printf("%zu\n", strlen(word));
```

That shows `5`.

`strlen` hands back a special "size" kind of number, so you show it with **`%zu`** instead of `%d`. Just think of `%zu` as "the placeholder for sizes."

---

## 🎯 Goal: show a word and its length

Here's the challenge's pattern in a tiny version. We want:

```text
hover has 5 letters
```

The plan in plain English:

1. Bring in the string toolbox.
2. Make a string holding **hover**.
3. Show the string, then the word "has," then its length, then "letters."

One `printf` with **two** placeholders does step 3: `%s` for the word, `%zu` for its length.

## Step through it 👣

Tap **Next**.

```walk
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[20] = "hover";
    printf("%s has %zu letters\n", word, strlen(word));
    return 0;
}
===
2 | Borrow the string toolbox, so `strlen` can be used. | |
5 | Make 20 `char` boxes and fill them: h, o, v, e, r, then the hidden `\0`. | word = "hover" |
6 | Before showing anything, work out `strlen(word)`: count h, o, v, e, r, then stop at `\0`. That's **5**. | word = "hover" |
6 | Now fill the placeholders **in order**: `%s` gets `word` (hover), `%zu` gets 5. | word = "hover" | hover has 5 letters
7 | Done. | word = "hover" | hover has 5 letters
```

---

## 🎯 Your turn, step 2: count the letters ✍️

```write
The starter has a string holding `Raven`. Show it and its length, so the screen shows `Raven has 5 letters`.

Use one `printf` with `%s` for the word and `%zu` for `strlen(word)`.
=== starter
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[16] = "Raven";

    return 0;
}
=== expected
Raven has 5 letters
=== solution
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[16] = "Raven";
    printf("%s has %zu letters\n", word, strlen(word));

    return 0;
}
```

Put step 1 and step 2 together, and you have the challenge.

---

## You can't use = or == on strings

Arrays can't be filled or compared with the normal symbols:

- `name = "Alex";` is an **error**: you can't assign to an array.
- `if (name == "Sam")` builds, but **doesn't compare the letters**. It's always false.

Use the toolbox instead:

- **`strcpy(name, "Alex");`** copies text into an array.
- **`strcmp(name, "Sam") == 0`** checks whether two strings match. It hands back 0 when they're the same.

Checking which flight mode the pilot picked, like `"LAND"` or `"HOVER"`? That's `strcmp`. 🎛️

```quiz
How do you check whether the string in `password` is "letmein"?
- `if (password == "letmein")`
- `if (password = "letmein")`
* `if (strcmp(password, "letmein") == 0)`
- `if (strlen(password) == "letmein")`
? Right! strcmp compares the letters and returns 0 when they match. Using == on arrays doesn't compare the text.
```

---

## Predict it 🔮

Remember: `strcmp` returns 0 when the strings match. (RTL means Return to Launch, a real flight mode on PX4 and ArduPilot drones.)

```predict
#include <stdio.h>
#include <string.h>

int main(void) {
    char mode[10] = "RTL";
    printf("%zu\n", strlen(mode));
    if (strcmp(mode, "RTL") == 0) {
        printf("Returning home\n");
    } else {
        printf("Holding position\n");
    }
    return 0;
}
===
3
Returning home
```

## Find the bug 🐛

This builds, but it never says "Welcome!" even with the right password. Which line?

```bug
char password[20];
scanf("%19s", password);
!if (password == "letmein") {
    printf("Welcome!\n");
}
? == on arrays doesn't compare the letters. Use strcmp(password, "letmein") == 0 instead.
```

---

## Exercise: name that drone 🏷️

Write a program that reads a drone's name and displays how many characters it has.

The input box has `Falcon1`. With that input, the output must be exactly:

```expected
Drone name Falcon1 has 7 characters
```

**How:**

1. Keep `#include <string.h>` at the top (the starter has it).
2. Create `char drone_name[16];` and read it with `scanf("%15s", drone_name);`.
3. Display the drone_name with `%s` and its length with `%zu` and `strlen(drone_name)`.

Then try your own drone name (one word, no spaces).

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 16 complete! 🎉

What you learned:

- A **string** is text, stored as an array of `char`s, written in double quotes.
- **`\0`** is the invisible end marker. Always leave a box for it.
- **`%s`** shows or reads a string. In `scanf`, use a width like `%15s`, and no `&`.
- **`string.h`** has `strlen` (length, shown with `%zu`), `strcpy` (copy), and `strcmp` (compare; 0 means equal).

Match them up:

```match
\0 = The invisible end-of-string marker
%s = Placeholder for a string
strlen = Counts the characters in a string
strcpy = Copies text into a string
strcmp = Compares two strings (0 means equal)
```

**Next up, Module 7:** pointers, which finally explain that `&`.
