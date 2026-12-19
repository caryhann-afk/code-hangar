# Lesson 16: Strings 🔤

You've been displaying text since Lesson 1, but you haven't stored any in a variable yet. In C, a piece of text is called a **string**, and it's really just an array of `char`s, one letter per box.

By the end of this lesson, you'll:

- store text in a `char` array
- know about the invisible end marker, `\0`
- read a drone's name and count its letters

---

## A string is an array of characters

```c
char drone_name[10] = "Falcon1";
```

This makes an array of 10 `char` boxes and fills the start with the letters of `"Falcon1"`.

Double quotes make a string. (Single quotes, `'F'`, are just one `char`.)

Display a string with **`%s`**:

```c
// Drone name: Falcon1
printf("Drone name: %s\n", drone_name);
```

---

## The secret end marker

How does `printf` know where the text ends inside a 10-box array? C sneaks in a special invisible character after the last letter: **`\0`**, the **null character**. Its value is 0.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8–9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Char | F | a | l | c | o | n | 1 | \0 | (unused) |

Every string function reads letters until it hits `\0`, then stops.

**Important:** the array needs room for the `\0`. A 7-letter word needs at least 8 boxes.

---

## Quick check

```quiz
What's the smallest array that can hold the string "cats"?
- char word[4];
* char word[5];
- char word[3];
- Any size works
? Correct! "cats" is 4 letters plus the hidden \0 at the end, so it needs 5 boxes.
```

---

## Reading a word with scanf

Use `%s` with `scanf` to read one word:

```c
char drone_name[16];
scanf("%15s", drone_name);
```

Two things are different from reading a number:

- **No `&`.** An array's name already tells `scanf` where it lives in memory. (The pointers lesson explains why.)
- **`%15s` instead of `%s`.** The 15 means "read at most 15 characters," leaving room for the `\0` in a 16-box array. Without it, a really long name could overflow the array.

`%s` stops at the first space, so it reads one word at a time.

---

## 🆕 Meet the words: `strlen`, `strcpy`, `strcmp`

- **What they mean:** **str**ing **len**gth, **str**ing **c**o**py**, and **str**ing **c**o**mp**are. C names are short because of the tiny computers of the 1970s.
- **Kind of word:** library tools, like `printf`. They live in a different toolbox, `string.h`, so you borrow them with `#include <string.h>`.
- **Why they exist:** C can't copy or compare a whole string with `=` or `==` the way it does with numbers. These tools do it letter by letter for you.

---

## The string toolbox

`#include <string.h>` brings in a toolbox of string functions. The most useful one:

**`strlen`** ("string length") tells you how many characters are in a string, not counting the `\0`.

```c
#include <string.h>

char word[20] = "hover";
printf("%zu\n", strlen(word));    // 5
```

`strlen` returns a special "size" type, displayed with **`%zu`**. Just think of it as "the placeholder for sizes."

---

## Try it: string tools ▶

Change the word, and watch `strlen` change. Try a word with a space in it, too.

```try
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[20] = "hover";
    printf("%s has %zu letters\n", word, strlen(word));
    strcpy(word, "orbit");
    printf("Now it says %s\n", word);
    return 0;
}
```

---

## You can't use = or == on strings

Arrays can't be assigned or compared with the normal operators:

```c
char name[10] = "Sam";
// error: can't assign to an array
name = "Alex";
// compiles, but doesn't compare the text!
if (name == "Sam") { }
```

Use the toolbox instead:

- **`strcpy(name, "Alex");`** copies text into an array.
- **`strcmp(name, "Sam") == 0`** checks whether two strings match. It returns 0 when they're the same.

Checking which flight mode the pilot picked, like `"LAND"` or `"HOVER"`? That's `strcmp`. 🎛️

---

## Quick check

```quiz
How do you check whether the string in password is "letmein"?
- if (password == "letmein")
- if (password = "letmein")
* if (strcmp(password, "letmein") == 0)
- if (strlen(password) == "letmein")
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

---

## Find the bug 🐛

This compiles, but it never says "Welcome!" even with the right password. Why?

```bug
char password[20];
scanf("%19s", password);
!if (password == "letmein") {
    printf("Welcome!\n");
}
? == on arrays doesn't compare the letters. Use strcmp(password, "letmein") == 0 instead.
```

---

## Fill in the blanks ✏️

Read a name, then greet it.

```blanks
char name[16];
scanf("[[%15s]]", [[name]]);
printf("Hi, [[%s]]!\n", name);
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

---

## Lesson 16 complete! 🎉

New words:

- **String:** text, stored as an array of `char`s, written in double quotes.
- **`\0`:** the invisible end-of-string marker. Leave a box for it.
- **`%s`:** placeholder for strings. In `scanf`, use a width like `%15s` and no `&`.
- **`string.h`:** `strlen` (length), `strcpy` (copy), `strcmp` (compare; 0 means equal).

Match them up:

```match
\0 = The invisible end-of-string marker
%s = Placeholder for a string
strlen = Counts the characters in a string
strcpy = Copies text into a string
strcmp = Compares two strings (0 means equal)
```

**Next up, Module 7:** pointers, which finally explain that `&`.
