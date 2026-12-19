# Keyboard Guide: Typing Code Symbols ⌨️

Code uses a lot of symbols you rarely type in a text message: `{ } ; & % < > | #`. This guide shows exactly where to find every one, on a computer and on an iPhone.

## 🎯 What you'll learn

By the end of this guide, you'll type this line of code yourself, finding every symbol on your own keyboard:

```c
if (5 >= 3 && 2 != 4) { printf("Symbols mastered!\n"); }
```

The plan:

1. Learn the big secret: **"special" symbols like ≤ are typed with two normal keys**.
2. See where every coding symbol lives, on a computer and on an iPhone.
3. Practice spotting and typing symbols.
4. Type the line above.

Come back to this guide anytime. It's on the Home screen under **⌨ Keyboard guide**.

---

## The big secret: no fancy symbols

In math class you write **≤**, **≥**, **≠**, and **×**. Your keyboard doesn't have those keys, and that's fine, because **C doesn't use them either.**

C spells them with ordinary keys, typed one after the other:

| Math symbol | In C, type | Keys you press |
| --- | --- | --- |
| ≤ (less than or equal) | `<=` | `<` then `=` |
| ≥ (greater than or equal) | `>=` | `>` then `=` |
| = (is it equal?) | `==` | `=` then `=` |
| ≠ (not equal) | `!=` | `!` then `=` |
| × (multiply) | `*` | the asterisk (star) |
| ÷ (divide) | `/` | the slash |

**Never type ≤, ≥, ≠, × or ÷ in your code.** The compiler doesn't recognize them and will show an error. Always use the two-key versions.

---

## Quick check

```quiz
How do you write "less than or equal to" in C?
- ≤
* <=
- =<
- < =
? Right! It's two keys typed right next to each other: < then =. No space between them, and the < always comes first.
```

---

## More two-key symbols

A few other C symbols are also two keys typed together, with **no space** between them:

| Type | Keys | Means |
| --- | --- | --- |
| `&&` | `&` `&` | and |
| `\|\|` | `\|` `\|` | or |
| `++` | `+` `+` | add one |
| `--` | `-` `-` | subtract one |
| `+=` | `+` `=` | add to |
| `\n` | `\` then the letter `n` | new line (inside quotes) |
| `//` | `/` `/` | start a comment |

**Tip:** if you put a space in the middle (`< =` or `& &`), the compiler won't understand it. Keep the two keys touching.

---

## On a computer keyboard

Most symbols sit on the number row or near Enter. **Hold Shift** to get the top symbol on a key.

| Symbol | Name | How to type it |
| --- | --- | --- |
| `!` | exclamation | Shift + 1 |
| `#` | hash | Shift + 3 |
| `%` | percent | Shift + 5 |
| `&` | ampersand | Shift + 7 |
| `*` | asterisk (star) | Shift + 8 |
| `(` `)` | parentheses | Shift + 9, Shift + 0 |
| `_` | underscore | Shift + minus (`-`) key |
| `+` | plus | Shift + equals (`=`) key |
| `{` `}` | braces (curly brackets) | Shift + `[`, Shift + `]` (right of P) |
| `[` `]` | square brackets | the keys right of P (no Shift) |
| `;` | semicolon | the key right of L (no Shift) |
| `:` | colon | Shift + `;` |
| `"` | double quote | Shift + `'` (right of `;`) |
| `'` | single quote | the key right of `;` (no Shift) |
| `<` `>` | less / greater than | Shift + `,` and Shift + `.` |
| `/` | slash | the key right of `.` (no Shift) |
| `\` | backslash | the key above Enter |
| `\|` | pipe | Shift + `\` (above Enter) |

---

## On an iPhone

Your letter keyboard has no symbols, so you switch layers:

- Tap **123** (bottom left) for the first symbol page.
- From there, tap **#+=** for the second symbol page.
- Tap **ABC** to go back to letters.

| Symbol | Where it is on iPhone |
| --- | --- |
| `( ) ; : " & -` | **123** page, middle row |
| `. , ? ! '` | **123** page, bottom row |
| `[ ] { } # % * + =` | **#+=** page, top row |
| `_ \ \| < >` | **#+=** page, middle row |

**Even easier: the symbol bar.** In Code Hangar's **Code** tab, there's a row of symbol keys right above your keyboard. Swipe it left and right. It has `{ } ( ) ; " & %` and the two-key symbols like `<=`, `==`, `&&`, and `||` as single taps.

---

## Quick check

```quiz
On an iPhone, where do you find the { and } braces?
- On the letter keyboard
- 123 page, middle row
* #+= page, top row
- You can't type them on a phone
? Yes! Tap 123, then #+=, and braces are on the top row. Or just tap { and } in Code Hangar's symbol bar above the keyboard.
```

---

## Find the bug 🐛

Someone copied this from a math worksheet. One line won't compile.

```bug
int age = 15;
!if (age ≥ 13) {
    printf("Teen\n");
}
? ≥ isn't a C symbol. Type it as two keys: >= (greater-than, then equals).
```

---

## Find the bug 🐛

This one has a sneaky space. Which line?

```bug
int a = 5;
int b = 5;
!if (a = = b) {
    printf("Same!\n");
}
? Two-key symbols can't have a space in the middle. It should be == with the two equals signs touching.
```

---

## Type the symbols ✏️

Type the C version of each math idea into the boxes.

```blanks
if (score [[>=]] 90)          // score is at least 90
if (lives [[==]] 0)           // lives equals 0
if (level [[!=]] 1)           // level is not 1
if (age [[<=]] 12)            // age is 12 or less
total = price [[*]] 3;        // price times 3
```

---

## Try it: every symbol ▶

This program uses most of the symbols from this guide. Run it, then try retyping a few lines yourself to practice.

```try
#include <stdio.h>

int main(void) {
    int score = 85;
    int lives = 3;
    // && means "and", || means "or"
    if (score >= 80 && lives != 0) {
        printf("Great run! Score: %d\n", score);
    }
    if (score < 50 || lives == 0) {
        printf("Try again\n");
    }
    lives++;
    printf("Lives: %d\n", lives);
    return 0;
}
```

---

## Exercise: type it yourself

Time to type symbols for real. In the code editor (the **Code** tab on a phone), there's a marked spot inside `main`. Type this line there, exactly:

```c
if (5 >= 3 && 2 != 4) { printf("Symbols mastered!\n"); }
```

**Type it yourself. Don't copy and paste!** The whole point is finding the keys. Use the tables on the earlier screens, or the symbol bar on a phone.

Then press **Run**. The output must be exactly:

```expected
Symbols mastered!
```

**Got an error?** Check for spaces inside the two-key symbols (`>=`, `&&`, `!=`), and make sure every `(` has a `)` and every `{` has a `}`.

---

## Match them up

Match each symbol to its name.

```match
; = semicolon
& = ampersand
| = pipe
{ } = braces (curly brackets)
\ = backslash
# = hash
```

---

## You've got the keyboard! 🎉

The big ideas:

- **No fancy symbols.** ≤ is `<=`, ≥ is `>=`, ≠ is `!=`, × is `*`, ÷ is `/`.
- **Two-key symbols** (`<=` `==` `!=` `&&` `||` `++`) are typed with **no space** in the middle.
- **On a computer,** hold **Shift** for the top symbol on a key.
- **On an iPhone,** use **123** and **#+=**, or the **symbol bar** above the keyboard.

You can reopen this guide anytime from **⌨ Keyboard guide** on the Home screen.

**Next up, Lesson 2:** reading your first program line by line.
