#include <iostream>

// 1. Finish clampTo: keep v between lo and hi.
template <typename T>
T clampTo(T v, T lo, T hi) {
    return v;
}

// 2. Finish add: track the lowest and highest values seen.
template <typename T>
class MinMax {
    T lowest{};
    T highest{};
    bool any = false;

public:
    void add(T v) {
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
