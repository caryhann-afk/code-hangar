#include <iostream>
#include <vector>

int main() {
    std::vector<int> alts;
    int a;

    while (std::cin >> a) {
        alts.push_back(a);
    }

    int highest = 0;
    int total = 0;
    int over = 0;

    for (int x : alts) {
        if (x > highest) highest = x;
        total = total + x;
        if (x > 121) over = over + 1;
    }

    std::cout << "Readings: " << alts.size() << "\n";
    std::cout << "Highest: " << highest << " m\n";
    std::cout << "Average: " << total / alts.size() << " m\n";
    std::cout << "Over 121 m: " << over << "\n";

    return 0;
}
