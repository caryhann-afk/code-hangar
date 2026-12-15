#include <iostream>

class Battery {
private:
    int percent = 100;

public:
    void use(int amount) {
        percent = percent - amount;
        if (percent < 0) {
            percent = 0;
        }
    }

    int charge() {
        return percent;
    }

    bool isEmpty() {
        return percent == 0;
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
