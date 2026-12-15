#include <iostream>

// 1. Change the parameter so drain changes the caller's battery,
//    then subtract 2 * minutes from it.
void drain(int battery, int minutes) {
}

// 2. Change the parameter so cap changes the caller's altitude,
//    then set it to 121 when it is above 121.
void cap(double alt) {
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
