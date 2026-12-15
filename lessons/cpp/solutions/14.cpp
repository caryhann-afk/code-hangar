#include <iostream>
#include <stdexcept>
#include <string>

void setAltitude(int alt) {
    if (alt > 121) {
        throw std::out_of_range(std::to_string(alt) + " is above the 121 m limit");
    }
    std::cout << "Altitude set to " << alt << "\n";
}

int main() {
    std::string word, value;
    int ok = 0;
    int total = 0;

    while (std::cin >> word >> value) {
        total++;
        try {
            int alt = std::stoi(value);
            setAltitude(alt);
            ok++;
        } catch (const std::invalid_argument &) {
            std::cout << "Error: not a number: " << value << "\n";
        } catch (const std::out_of_range &e) {
            std::cout << "Error: " << e.what() << "\n";
        }
    }

    std::cout << "Commands OK: " << ok << " of " << total << "\n";
    return 0;
}
