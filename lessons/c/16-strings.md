# Lesson 16: Strings

You've been displaying text since Lesson 1, but you haven't stored any in a variable yet. In C, a piece of text is called a **string**, and it's really just an array of `char`s.

By the end of this lesson, you will:

- store text in a `char` array
- know about the invisible end marker, `\0`
- read a word with `scanf` and measure it with `strlen`

---

## A string is an array of characters

```c
char callsign[10] = "N172SP";
```

This makes an array of 10 `char` boxes and fills the start with the letters of `"N172SP"`.

Double quotes make a string. (Single quotes, `'N'`, are one `char`.)

Display a string with **`%s`**:

```c
printf("Callsign: %s\n", callsign);   // Callsign: N172SP
```

---

## The hidden end marker

How does `printf` know where the text ends inside a 10-box array? C puts a special invisible character after the last letter: **`\0`**, the **null character**. Its value is 0.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7–9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Char | N | 1 | 7 | 2 | S | P | \0 | (unused) |

Every string function reads letters until it hits `\0`, then stops.

**Important:** the array needs room for the `\0`. A 6-letter word needs at least 7 boxes.

---

## Quick check

```quiz
What's the smallest array that can hold the string "KCHA"?
- char airport[4];
* char airport[5];
- char airport[3];
- Any size works
? Correct. "KCHA" is 4 letters plus the hidden \0 at the end, so it needs 5 boxes.
```

---

## Reading a word with scanf

Use `%s` with `scanf` to read one word:

```c
char callsign[10];
scanf("%9s", callsign);
```

Two things are different from reading a number:

- **No `&`.** An array's name already tells `scanf` where it is in memory. (The pointers lesson explains why.)
- **`%9s` instead of `%s`.** The 9 means "read at most 9 characters," leaving room for the `\0` in a 10-box array. Without it, a long word could overflow the array.

`%s` stops at the first space, so it reads one word at a time.

---

## The string toolbox

`#include <string.h>` brings in a toolbox of string functions. The most useful one is:

**`strlen`** ("string length") returns how many characters are in a string, not counting the `\0`.

```c
#include <string.h>

char word[20] = "Cessna";
printf("%zu\n", strlen(word));    // 6
```

`strlen` returns a special size type, displayed with **`%zu`**. Think of it as "the placeholder for sizes."

---

## You can't use = or == on strings

Arrays can't be assigned or compared with the usual operators:

```c
char a[10] = "KCHA";
a = "KATL";               // error: can't assign to an array
if (a == "KCHA") { }      // compiles, but doesn't compare the text!
```

Use the toolbox instead:

- **`strcpy(a, "KATL");`** copies text into an array.
- **`strcmp(a, "KCHA") == 0`** checks whether two strings match. It returns 0 when they're the same.

---

## Quick check

```quiz
How do you check whether the string in airport is "KCHA"?
- if (airport == "KCHA")
- if (airport = "KCHA")
* if (strcmp(airport, "KCHA") == 0)
- if (strlen(airport) == "KCHA")
? Right. strcmp compares the letters and returns 0 when the two strings match. == on arrays doesn't compare the text.
```

---

## Exercise: callsign length

Write a program that reads a callsign and displays how many characters it has.

The input box contains `N172SP`. With that input, the output must be exactly:

```expected
Callsign N172SP has 6 characters
```

**How:**

1. Add `#include <string.h>` at the top (the starter has it).
2. Create `char callsign[16];` and read it with `scanf("%15s", callsign);`.
3. Display the callsign with `%s` and its length with `%zu` and `strlen(callsign)`.

Then try your own tail number.

---

## Lesson 16 complete

Here are the new words:

- **String:** text, stored as an array of `char`s, written in double quotes.
- **`\0`:** the invisible end-of-string marker. Leave a box for it.
- **`%s`:** placeholder for strings. In `scanf`, use a width like `%15s` and no `&`.
- **`string.h`:** `strlen` (length), `strcpy` (copy), `strcmp` (compare; 0 means equal).

**Next up, Module 7:** pointers, which finally explain that `&`.
