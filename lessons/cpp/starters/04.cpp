#include <iostream>

class Battery {
private:
    int percent = 100;

public:
    // 1. Subtract amount from percent. Never let it go below 0.
    void use(int amount) {
    }

    // 2. Return the current percent.
    int charge() {
        return 0;
    }

    // 3. Return true when percent is 0.
    bool isEmpty() {
        return false;
    }
};

int main() {
    Battery b;
    std::cout << "Charge: " << b.charge() << "\n";
    b.use(35);
    std::cout << "Charge: " << b.charge() << "\n";
    b.use(80);
    std::cout << "Charge: " << b.charge() << "\n";
    std::cout << "Empty: " << (b.isEmpty() ? "yes" : "no") << "\n";
    return 0;
}
