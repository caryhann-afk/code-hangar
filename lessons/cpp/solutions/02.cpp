#include <iostream>
#include <string>

int main() {
    std::string name;
    int battery = 0;

    std::cin >> name >> battery;

    std::string callsign = name + "-1";

    std::cout << callsign << " reports " << battery << " percent\n";
    std::cout << "Callsign length: " << callsign.size() << "\n";

    if (battery >= 30) {
        std::cout << "Status: GO\n";
    } else {
        std::cout << "Status: NO GO\n";
    }

    return 0;
}
