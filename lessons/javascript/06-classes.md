# JavaScript Lesson 6: Classes 🏗️

Welcome to Module 2. A ground station keeps track of many drones, and each one has the same kind of data and the same actions. A **class** is the blueprint for that.

By the end of this lesson, you'll:

- write a class with a constructor and methods
- use `this` to reach an object's own fields
- add a getter, and build one class on top of another

---

## A class

```javascript
class Drone {
  constructor(name, battery) {
    this.name = name;
    this.battery = battery;
    this.altitude = 0;
  }

  climb(metres) {
    this.altitude += metres;
    this.battery -= metres / 10;
  }

  status() {
    return `${this.name}: ${this.altitude} m, ${this.battery}%`;
  }
}

const hawk = new Drone("Hawk", 90);
hawk.climb(30);
console.log(hawk.status());   // Hawk: 30 m, 87%
```

- `constructor` runs once, when `new Drone(...)` makes an object.
- `this` means "the object this method was called on".
- Every drone made from the class gets its own fields and shares the methods.

---

## Quick check

```quiz
What does new Drone("Kite", 50) do?
- Calls the climb method
* Makes a new object and runs the constructor with "Kite" and 50
- Copies the hawk object
- Prints the drone's status
? Right! new makes a fresh object, and the constructor fills in its fields.
```

---

## Getters

A **getter** looks like a field but is worked out each time you read it:

```javascript
class Drone {
  constructor(name, battery) {
    this.name = name;
    this.battery = battery;
  }
  get low() {
    return this.battery < 30;
  }
}

const bolt = new Drone("Bolt", 22);
console.log(bolt.low);   // true   (no brackets)
```

---

## Predict it 🔮

```predict
class Counter {
  constructor() {
    this.count = 0;
  }
  add() {
    this.count += 1;
    return this;
  }
}
const a = new Counter();
const b = new Counter();
a.add().add();
b.add();
console.log(a.count, b.count);
===
2 1
```

---

## Building on a class

`extends` makes a new class that starts with everything another class has. `super(...)` runs the parent's constructor.

```javascript
class CameraDrone extends Drone {
  constructor(name, battery) {
    super(name, battery);
    this.photos = 0;
  }
  snap() {
    this.photos += 1;
    this.battery -= 1;
  }
}
```

A `CameraDrone` still has `climb` and `status`, plus its own `snap`.

---

## Fill in the blanks ✏️

Finish the class so the program prints `Wasp is armed`.

```blanks
class Drone {
  [[constructor]](name) {
    this.name = name;
    this.armed = false;
  }
  arm() {
    [[this]].armed = true;
  }
}
const d = [[new]] Drone("Wasp");
d.arm();
console.log(`${d.name} is ${d.armed ? "armed" : "disarmed"}`);
```

---

## Find the bug 🐛

This stops with "ReferenceError: battery is not defined". Which line is wrong?

```bug
class Drone {
  constructor(battery) {
    this.battery = battery;
  }
  drain() {
!    battery -= 5;
  }
}
const d = new Drone(80);
d.drain();
? Inside a method, the object's fields are reached through this. It should be this.battery -= 5;
```

---

## Try it ▶

Make a third drone, climb it, and print the fleet again.

```try
class Drone {
  constructor(name, battery) {
    this.name = name;
    this.battery = battery;
    this.altitude = 0;
  }
  climb(metres) {
    this.altitude += metres;
    this.battery -= metres / 10;
  }
  get low() {
    return this.battery < 30;
  }
}

const fleet = [new Drone("Hawk", 90), new Drone("Bolt", 31)];
fleet[0].climb(40);
fleet[1].climb(20);

for (const d of fleet) {
  console.log(`${d.name}: ${d.altitude} m, ${d.battery}%${d.low ? " LOW" : ""}`);
}
```

---

## Put it in order 🔢

Arrange the lines into a class that prints `Hawk 1`.

```order
class Drone {
  constructor(name) {
    this.name = name;
    this.flights = 0;
  }
  fly() {
    this.flights += 1;
  }
}
const d = new Drone("Hawk");
d.fly();
console.log(d.name, d.flights);
```

---

## Exercise: a drone class 🛩️

Finish the `Drone` class so the program prints exactly:

```expected
Hawk: 0 m, 100%, LANDED
Hawk: 50 m, 95%, FLYING
Hawk: 20 m, 92%, FLYING
Hawk: 0 m, 90%, LANDED
Photos taken: 3
```

**How:**

1. The constructor sets `name`, `battery` to 100 and `altitude` to 0.
2. `climb(m)` adds `m` to the altitude and uses `m / 10` percent of battery.
3. `descend(m)` takes `m` away from the altitude (never below 0) and uses `m / 10` percent.
4. A getter `state` gives `"FLYING"` above 0 m and `"LANDED"` at 0 m.
5. `report()` returns the line in the format above.
6. `CameraDrone` extends `Drone` and counts photos with `snap()`.
