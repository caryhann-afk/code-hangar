#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Drone {
    std::string name;
    int battery;
};

int main() {
    std::vector<Drone> fleet = {
        {"Hawk", 82}, {"Bolt", 25}, {"Moth", 47}, {"Kite", 18}, {"Wasp", 91}
    };

    // 1. Sort fleet by battery, lowest first, with std::sort and a lambda.

    std::cout << "By battery: ";
    for (size_t i = 0; i < fleet.size(); i++) {
        if (i > 0) std::cout << ", ";
        std::cout << fleet[i].name << " " << fleet[i].battery;
    }
    std::cout << "\n";

    // 2. Count drones with battery under 30 (std::count_if),
    //    and print "Need charging: <count>"

    // 3. Find the first drone with battery over 80 (std::find_if),
    //    and print "First ready: <name>"

    return 0;
}
