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
    // 1. name() returns "TAKEOFF". update adds 30 to alt.
    std::string name() const override { return ""; }
    void update(double &alt) override {}
};

class Hold : public FlightMode {
public:
    // 2. name() returns "HOLD". update leaves alt alone.
    std::string name() const override { return ""; }
    void update(double &alt) override {}
};

class Land : public FlightMode {
public:
    // 3. name() returns "LAND". update sets alt to 0.
    std::string name() const override { return ""; }
    void update(double &alt) override {}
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
