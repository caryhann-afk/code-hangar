#include <iostream>
#include <stdexcept>
#include <string>

// 1. Throw std::out_of_range when alt is over 121.
//    Message: std::to_string(alt) + " is above the 121 m limit"
void setAltitude(int alt) {
    std::cout << "Altitude set to " << alt << "\n";
}

int main() {
    std::string word, value;
    int ok = 0;
    int total = 0;

    while (std::cin >> word >> value) {
        total++;
        // 2. try: int alt = std::stoi(value); setAltitude(alt); ok++;
        // 3. catch std::invalid_argument: print "Error: not a number: <value>"
        // 4. catch std::out_of_range: print "Error: " and e.what()
    }

    std::cout << "Commands OK: " << ok << " of " << total << "\n";
    return 0;
}
