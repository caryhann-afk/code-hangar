#include <iostream>

template <typename T>
T clampTo(T v, T lo, T hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}

template <typename T>
class MinMax {
    T lowest{};
    T highest{};
    bool any = false;

public:
    void add(T v) {
        if (!any) {
            lowest = v;
            highest = v;
            any = true;
        } else {
            if (v < lowest) lowest = v;
            if (v > highest) highest = v;
        }
    }
    T low() const { return lowest; }
    T high() const { return highest; }
};

int main() {
    std::cout << "Throttle: " << clampTo(140, 0, 100) << "\n";
    std::cout << "Altitude: " << clampTo(130.5, 0.0, 121.0) << "\n";

    MinMax<double> volts;
    volts.add(16.8);
    volts.add(15.9);
    volts.add(15.2);
    volts.add(16.1);
    std::cout << "Lowest volts: " << volts.low() << "\n";
    std::cout << "Highest volts: " << volts.high() << "\n";
    return 0;
}
