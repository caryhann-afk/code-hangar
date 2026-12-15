#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> minutes;
    std::string name;
    int m;

    while (std::cin >> name >> m) {
        minutes[name] += m;
    }

    for (const auto &p : minutes) {
        std::cout << p.first << ": " << p.second << " min\n";
    }

    std::cout << "Drones: " << minutes.size() << "\n";

    return 0;
}
