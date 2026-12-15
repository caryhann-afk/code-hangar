#include <iostream>

void drain(int &battery, int minutes) {
    battery = battery - 2 * minutes;
}

void cap(double &alt) {
    if (alt > 121) {
        alt = 121;
    }
}

int main() {
    int battery = 100;
    double altitude = 140;

    drain(battery, 12);
    cap(altitude);

    std::cout << "Battery after 12 minutes: " << battery << "\n";
    std::cout << "Altitude capped: " << altitude << "\n";
    return 0;
}
