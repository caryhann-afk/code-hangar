#include <iostream>

struct BatteryStatus {
    int percent;
};

template <typename T>
class Topic {
    T data{};
    int generation = 0;
public:
    void publish(const T &msg) { data = msg; generation++; }
    int gen() const { return generation; }
    const T &get() const { return data; }
};

template <typename T>
class Subscription {
    const Topic<T> &topic;
    int lastSeen = 0;
public:
    Subscription(const Topic<T> &t) : topic(t) {}

    bool update(T &out) {
        if (topic.gen() == lastSeen) {
            return false;
        }
        lastSeen = topic.gen();
        out = topic.get();
        return true;
    }
};

int main() {
    Topic<BatteryStatus> battery_status;
    Subscription<BatteryStatus> commander_sub(battery_status);

    // What the battery module publishes each cycle (0 means nothing new).
    int readings[4] = {64, 0, 18, 0};

    for (int cycle = 1; cycle <= 4; cycle++) {
        // Battery module
        if (readings[cycle - 1] > 0) {
            battery_status.publish({readings[cycle - 1]});
        }

        // Commander module
        BatteryStatus msg{};
        std::cout << "Cycle " << cycle << ": ";
        if (commander_sub.update(msg)) {
            std::cout << "battery " << msg.percent << " percent";
            if (msg.percent < 20) {
                std::cout << ", return to launch";
            }
            std::cout << "\n";
        } else {
            std::cout << "no new data\n";
        }
    }
    return 0;
}
