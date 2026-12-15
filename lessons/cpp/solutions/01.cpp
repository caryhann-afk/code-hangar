#include <iostream>

int main() {
    const char *name = "Hawk";
    int battery = 92;
    int satellites = 14;

    std::cout << "Drone: " << name << "\n";
    std::cout << "Battery: " << battery << " percent\n";
    std::cout << "Satellites: " << satellites << "\n";

    return 0;
}
