#include <iostream>

constexpr double MAX_ALTITUDE = 121.0;

class Drone {
private:
    double altitude = 0;

public:
    void setAltitude(double a) {
        if (a < 0) a = 0;
        if (a > MAX_ALTITUDE) a = MAX_ALTITUDE;
        altitude = a;
    }

    double getAltitude() const {
        return altitude;
    }
};

void show(const Drone &d) {
    std::cout << "Altitude: " << d.getAltitude() << "\n";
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
