# Lesson 17: Pointers

Pointers have a reputation as the hardest part of C. They're really just one idea: **a variable that holds the location of another variable.** Take this lesson slowly, and use Back as often as you like.

By the end of this lesson, you will:

- know what a memory address is
- create a pointer and use it to read and change another variable
- understand why `scanf` needs `&`

---

## Every variable lives somewhere

The computer's memory is like a giant airport with millions of numbered gates. Every variable sits at one gate, and that gate's number is its **address**.

```c
int fuel = 40;
```

This variable has a value (40) **and** an address (some gate number, like 7,340,112). You've only used the value so far.

---

## & gives you the address

Put `&` in front of a variable to get its address:

```c
int fuel = 40;
printf("Value: %d\n", fuel);
printf("Address: %p\n", (void *)&fuel);
```

Output (the address will differ every run):

```text
Value: 40
Address: 0x7ffd5e8c3a4c
```

`%p` displays an address, usually in hexadecimal (base 16, using digits 0–9 and letters a–f). The `(void *)` part just keeps `printf` happy. You won't need actual address numbers often; what matters is the idea.

---

## A pointer holds an address

A **pointer** is a variable whose value is an address.

```c
int fuel = 40;
int *p = &fuel;
```

- **`int *p`** means "p is a pointer to an int." The `*` here marks it as a pointer.
- **`= &fuel`** stores fuel's address in p.

Now `p` **points to** `fuel`. It's like writing a gate number on a sticky note: the note isn't the plane, but it tells you exactly where to find it.

---

## Quick check

```quiz
After  int speed = 120;  int *p = &speed;  what does p hold?
- 120
* The address of speed
- A copy of speed
- The letter p
? Right. p holds speed's address, the "gate number." To get to the 120, you follow the pointer, which is next.
```

---

## * follows the pointer

Put `*` in front of a pointer to **go to** the address and use what's there. This is called **dereferencing**.

```c
int fuel = 40;
int *p = &fuel;

printf("%d\n", *p);    // 40: follow p to fuel, read its value

*p = 25;               // follow p to fuel, and change it
printf("%d\n", fuel);  // 25: fuel itself changed!
```

`*p = 25` didn't change `p`. It went to the gate `p` points at, and changed the plane parked there.

---

## Two jobs for the * symbol

This trips everyone up, so here it is plainly:

- **In a declaration**, `int *p` means "p is a pointer."
- **Everywhere else**, `*p` means "go to where p points."

And remember:

- **`&x`**: the address of x. ("where is it?")
- **`*p`**: the value at the address in p. ("what's there?")

They're opposites. `*&fuel` is just `fuel`.

---

## Quick check

```quiz
int alt = 3000;  int *p = &alt;  *p = *p + 500;  What is alt now?
- 3000
* 3500
- 500
- The address plus 500
? Correct. *p means "the value at alt's address," so *p = *p + 500 reads 3000, adds 500, and stores 3500 back into alt.
```

---

## So that's why scanf needs &

```c
scanf("%d", &fuel);
```

`scanf` has to put a value **into** your variable. If you passed `fuel`, it would only get a copy of the current value and have nowhere to write the new one.

Passing `&fuel` gives it the **address**, so it can follow the pointer and change the real thing.

And strings don't need `&` because an array's name already acts as the address of its first box.

---

## Exercise

The starter code has a `fuel` variable and a pointer `p` pointing to it. **Without** writing `fuel =` anywhere, use only the pointer to burn 15 gallons, so the output is exactly:

```expected
Fuel before: 40
Fuel after: 25
```

**How:**

1. On the marked line, subtract 15 through the pointer: `*p = *p - 15;`
2. Run it. The last line displays `fuel` directly, and it changed.

That's the whole trick of pointers: changing something from somewhere else.

---

## Lesson 17 complete

Here are the new words:

- **Address:** where a variable lives in memory.
- **`&x`:** the address of x.
- **Pointer:** a variable holding an address, declared like `int *p`.
- **Dereference, `*p`:** follow the pointer to read or change the value there.

**Next up:** using pointers to let a function change your variables.
