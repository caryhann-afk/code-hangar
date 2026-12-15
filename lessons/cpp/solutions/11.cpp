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

    std::sort(fleet.begin(), fleet.end(),
              [](const Drone &a, const Drone &b) { return a.battery < b.battery; });

    std::cout << "By battery: ";
    for (size_t i = 0; i < fleet.size(); i++) {
        if (i > 0) std::cout << ", ";
        std::cout << fleet[i].name << " " << fleet[i].battery;
    }
    std::cout << "\n";

    int low = std::count_if(fleet.begin(), fleet.end(),
                            [](const Drone &d) { return d.battery < 30; });
    std::cout << "Need charging: " << low << "\n";

    auto it = std::find_if(fleet.begin(), fleet.end(),
                           [](const Drone &d) { return d.battery > 80; });
    if (it != fleet.end()) {
        std::cout << "First ready: " << it->name << "\n";
    }

    return 0;
}
