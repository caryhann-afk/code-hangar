#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Vehicle {
    double altitude = 0;
    int battery = 55;
};

class FlightMode {
public:
    virtual std::string name() const = 0;
    virtual void update(Vehicle &v) = 0;
    virtual bool done(const Vehicle &v) const = 0;
    virtual ~FlightMode() {}
};

class Takeoff : public FlightMode {
    double target;
public:
    Takeoff(double t) : target(t) {}
    std::string name() const override { return "TAKEOFF"; }
    void update(Vehicle &v) override { v.altitude = v.altitude + 10; }
    bool done(const Vehicle &v) const override { return v.altitude >= target; }
};

class Mission : public FlightMode {
    int legs;
    int legsDone = 0;
public:
    Mission(int n) : legs(n) {}
    std::string name() const override { return "MISSION"; }
    void update(Vehicle &v) override { legsDone++; }
    bool done(const Vehicle &v) const override { return legsDone == legs; }
};

class Land : public FlightMode {
public:
    std::string name() const override { return "LAND"; }
    void update(Vehicle &v) override {
        v.altitude = v.altitude - 15;
        if (v.altitude < 0) v.altitude = 0;
    }
    bool done(const Vehicle &v) const override { return v.altitude == 0; }
};

int main() {
    Vehicle v;
    std::vector<std::unique_ptr<FlightMode>> plan;
    plan.push_back(std::make_unique<Takeoff>(30));
    plan.push_back(std::make_unique<Mission>(4));
    plan.push_back(std::make_unique<Land>());

    size_t current = 0;
    int tick = 0;
    while (current < plan.size()) {
        tick++;
        FlightMode &mode = *plan[current];
        mode.update(v);
        v.battery = v.battery - 6;
        std::cout << "T" << tick << " " << mode.name() << ": alt " << v.altitude
                  << " m, battery " << v.battery << "\n";

        if (v.battery < 25 && mode.name() != "LAND") {
            std::cout << "FAILSAFE: low battery, switching to LAND\n";
            current = plan.size() - 1;
        } else if (mode.done(v)) {
            current++;
        }
    }
    std::cout << "Landed after " << tick << " ticks\n";
    return 0;
}
