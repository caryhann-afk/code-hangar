# Lesson 16: Strings 🔤

You've been displaying text since Lesson 1, but you haven't stored any in a variable yet. In C, a piece of text is called a **string**, and it's really just an array of `char`s, one letter per box.

By the end of this lesson, you'll:

- store text in a `char` array
- know about the invisible end marker, `\0`
- read a username and count its letters

---

## A string is an array of characters

```c
char username[10] = "gamer42";
```

This makes an array of 10 `char` boxes and fills the start with the letters of `"gamer42"`.

Double quotes make a string. (Single quotes, `'g'`, are just one `char`.)

Display a string with **`%s`**:

```c
printf("Username: %s\n", username);   // Username: gamer42
```

---

## The secret end marker

How does `printf` know where the text ends inside a 10-box array? C sneaks in a special invisible character after the last letter: **`\0`**, the **null character**. Its value is 0.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8–9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Char | g | a | m | e | r | 4 | 2 | \0 | (unused) |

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
char username[16];
scanf("%15s", username);
```

Two things are different from reading a number:

- **No `&`.** An array's name already tells `scanf` where it lives in memory. (The pointers lesson explains why.)
- **`%15s` instead of `%s`.** The 15 means "read at most 15 characters," leaving room for the `\0` in a 16-box array. Without it, a really long name could overflow the array.

`%s` stops at the first space, so it reads one word at a time.

---

## The string toolbox

`#include <string.h>` brings in a toolbox of string functions. The most useful one:

**`strlen`** ("string length") tells you how many characters are in a string, not counting the `\0`.

```c
#include <string.h>

char word[20] = "pizza";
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
    char word[20] = "pizza";
    printf("%s has %zu letters\n", word, strlen(word));
    strcpy(word, "tacos");
    printf("Now it says %s\n", word);
    return 0;
}
```

---

## You can't use = or == on strings

Arrays can't be assigned or compared with the normal operators:

```c
char name[10] = "Sam";
name = "Alex";               // error: can't assign to an array
if (name == "Sam") { }       // compiles, but doesn't compare the text!
```

Use the toolbox instead:

- **`strcpy(name, "Alex");`** copies text into an array.
- **`strcmp(name, "Sam") == 0`** checks whether two strings match. It returns 0 when they're the same.

Checking a password? That's `strcmp`. 🔐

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

Remember: `strcmp` returns 0 when the strings match.

```predict
#include <stdio.h>
#include <string.h>

int main(void) {
    char pet[10] = "cat";
    printf("%zu\n", strlen(pet));
    if (strcmp(pet, "cat") == 0) {
        printf("Meow\n");
    } else {
        printf("Woof\n");
    }
    return 0;
}
===
3
Meow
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

## Exercise: username length

Write a program that reads a username and displays how many characters it has.

The input box has `gamer42`. With that input, the output must be exactly:

```expected
Username gamer42 has 7 characters
```

**How:**

1. Keep `#include <string.h>` at the top (the starter has it).
2. Create `char username[16];` and read it with `scanf("%15s", username);`.
3. Display the username with `%s` and its length with `%zu` and `strlen(username)`.

Then try your own username.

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
