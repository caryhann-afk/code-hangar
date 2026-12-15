# C++ Lesson 15: How PX4's Parts Talk 📨

PX4 isn't one big program. It's dozens of separate **modules**: one reads the GPS, one watches the battery, one runs the flight modes, one spins the motors. They never call each other directly. Instead, they pass messages through a system called **uORB**, using a pattern called **publish/subscribe**. In this lesson you'll build a small version of it, using templates, references, and classes from this track.

By the end of this lesson, you'll:

- know what publish/subscribe means
- know what uORB topics, publications, and subscriptions are
- build a tiny message bus in C++

---

## Publish/subscribe

Think of a squadron's radio channel:

- Anyone with news **publishes** it on a channel: "Battery at 64 percent."
- Anyone who cares about that channel **subscribes** and checks it when they're ready.
- The person talking doesn't need to know who's listening.

In PX4, each channel is called a **topic**. There's a `battery_status` topic, a `vehicle_gps_position` topic, a `vehicle_command` topic, and hundreds more. The battery module publishes to `battery_status`. The Commander module (the part that decides when to return home) subscribes to it.

---

## Quick check

```quiz
Why don't PX4 modules call each other directly?
- C++ doesn't allow it
* So each module only needs to know about topics, not about the other modules
- It makes the drone fly faster
- Because modules are written in different languages
? Right! The battery module just publishes. It doesn't know or care who reads it, so modules can be added, removed, or tested on their own.
```

---

## What real PX4 code looks like

Here's the shape of real PX4 module code. It won't run here, but you can now read almost all of it:

```cpp
// Publishing
uORB::Publication<battery_status_s> _battery_pub{ORB_ID(battery_status)};
battery_status_s status{};
status.remaining = 0.64f;
_battery_pub.publish(status);

// Subscribing
uORB::Subscription _battery_sub{ORB_ID(battery_status)};
battery_status_s battery;
if (_battery_sub.update(&battery)) {
    // there's a new message since the last time we checked
}
```

- `battery_status_s` is a plain **struct** holding the message's fields.
- `uORB::Publication<...>` is a **class template**, filled in with the message type.
- `_battery_sub.update(&battery)` copies the newest message into `battery`, and returns `true` only if it's **new** since the last check.

PX4's style puts an underscore in front of member variable names, like `_battery_sub`.

---

## Building our own: the topic

A topic holds the latest message and counts how many times it's been published. That count is called the **generation**:

```cpp
template <typename T>
class Topic {
    T data{};
    int generation = 0;
public:
    void publish(const T &msg) { data = msg; generation++; }
    int gen() const { return generation; }
    const T &get() const { return data; }
};
```

It's a template, so the same code works for battery messages, GPS messages, or anything else.

---

## Building our own: the subscription

A subscription remembers which generation it saw last. If the topic's generation has moved on, there's something new:

```cpp
template <typename T>
class Subscription {
    const Topic<T> &topic;
    int lastSeen = 0;
public:
    Subscription(const Topic<T> &t) : topic(t) {}
    bool update(T &out);   // you'll write this one
};
```

**`const Topic<T> &topic`** is a reference stored inside the class. The subscription reads the real topic, not a copy, so it always sees the newest message. It has to be set in the initializer list, because a reference can't be left empty.

---

## Predict it 🔮

```predict
#include <iostream>

template <typename T>
class Topic {
    T data{};
    int generation = 0;
public:
    void publish(const T &msg) { data = msg; generation++; }
    int gen() const { return generation; }
    const T &get() const { return data; }
};

int main() {
    Topic<int> sats;
    std::cout << sats.gen() << "\n";
    sats.publish(9);
    sats.publish(12);
    std::cout << sats.gen() << " " << sats.get() << "\n";
    return 0;
}
===
0
2 12
```

---

## Find the bug 🐛

This subscription says "new data" every single time, even when nothing was published. Which line is missing something?

```bug
bool update(T &out) {
    if (topic.gen() == lastSeen) return false;
    out = topic.get();
!    return true;
}
? It never remembers what it has seen. Before returning, set lastSeen = topic.gen(); so the next check knows this message is old.
```

---

## Try it ▶

Here two subscribers read the same topic. Publish again in the middle and see who notices.

```try
#include <iostream>

struct GpsMsg { int sats; };

template <typename T>
class Topic {
    T data{};
    int generation = 0;
public:
    void publish(const T &msg) { data = msg; generation++; }
    int gen() const { return generation; }
    const T &get() const { return data; }
};

int main() {
    Topic<GpsMsg> gps;
    gps.publish({11});
    std::cout << "Navigator sees " << gps.get().sats << " sats\n";
    gps.publish({14});
    std::cout << "Logger sees " << gps.get().sats << " sats\n";
    std::cout << "Published " << gps.gen() << " times\n";
    return 0;
}
```

---

## Match them up 🧩

```match
module = One separate part of PX4, like the battery monitor
topic = A named channel for one kind of message
publish = Send a new message on a topic
subscribe = Read a topic's messages
generation = How many times a topic has been published
```

---

## Exercise: battery failsafe link 🔋

The starter has the `Topic` template, a `BatteryStatus` message, and a loop that runs four cycles of the flight controller. Write `Subscription::update` so the Commander only reacts to new messages. The output must be exactly:

```expected
Cycle 1: battery 64 percent
Cycle 2: no new data
Cycle 3: battery 18 percent, return to launch
Cycle 4: no new data
```

**How:**

1. If `topic.gen()` equals `lastSeen`, return `false`.
2. Otherwise, set `lastSeen` to `topic.gen()`, copy `topic.get()` into `out`, and return `true`.
3. Don't change `main`.

---

## C++ Lesson 15 complete! 🎉

You just built the core idea behind PX4's whole architecture. Real uORB adds speed tricks and works across threads, but the idea is the same: publish to a topic, and check your subscription for news.

**Next up:** the final project, a mini flight controller.
