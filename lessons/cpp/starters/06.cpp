#include <iostream>

constexpr double MAX_ALTITUDE = 121.0;

class Drone {
private:
    double altitude = 0;

public:
    // 1. Keep a between 0 and MAX_ALTITUDE, then store it in altitude.
    void setAltitude(double a) {
    }

    // 2. Return altitude, and mark this function const.
    double getAltitude() {
        return altitude;
    }
};

void show(const Drone &d) {
    // std::cout << "Altitude: " << d.getAltitude() << "\n";
    // Remove the // at the start of the line above once getAltitude is const.
}

int main() {
    Drone d;
    d.setAltitude(80);
    show(d);
    d.setAltitude(300);
    show(d);
    d.setAltitude(-20);
    show(d);
    return 0;
}
