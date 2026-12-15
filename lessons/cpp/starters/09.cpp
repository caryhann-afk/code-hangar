#include <iostream>
#include <vector>

int main() {
    std::vector<int> alts;
    int a;

    // 1. Read every number from the input into alts:
    //    while (std::cin >> a) { ... }

    int highest = 0;
    int total = 0;
    int over = 0;

    // 2. Loop over alts to find the highest, the total,
    //    and how many are over 121.

    std::cout << "Readings: " << alts.size() << "\n";
    // 3. Print the highest, the average (total / alts.size()),
    //    and the count over 121.

    return 0;
}
