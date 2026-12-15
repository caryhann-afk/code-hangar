#include <iostream>
#include <string>

class FlightMode {
public:
    virtual std::string name() const = 0;
    virtual void update(double &alt) = 0;
    virtual ~FlightMode() {}
};

class Takeoff : public FlightMode {
public:
    std::string name() const override { return "TAKEOFF"; }
    void update(double &alt) override { alt = alt + 30; }
};

class Hold : public FlightMode {
public:
    std::string name() const override { return "HOLD"; }
    void update(double &alt) override {}
};

class Land : public FlightMode {
public:
    std::string name() const override { return "LAND"; }
    void update(double &alt) override { alt = 0; }
};

int main() {
    Takeoff t;
    Hold h;
    Land l;
    FlightMode *plan[3] = {&t, &h, &l};

    double altitude = 0;
    for (int i = 0; i < 3; i++) {
        plan[i]->update(altitude);
        std::cout << plan[i]->name() << ": altitude " << altitude << "\n";
    }
    return 0;
}
