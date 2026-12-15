#include <iostream>
#include <string>

class Aircraft {
protected:
    std::string name;
    int battery = 100;

public:
    Aircraft(std::string n) : name(n) {}
    void status() const {
        std::cout << name << ": battery " << battery << "\n";
    }
};

// 1. Make FixedWing inherit from Aircraft.
class FixedWing {
    double wingspan = 0;

public:
    // 2. Write the constructor. It takes a name and a wingspan,
    //    and calls Aircraft(n) first.

    void showWingspan() const {
        std::cout << "Wingspan: " << wingspan << " m\n";
    }

    // 3. Write glide(): prints "<name> gliding"
};

int main() {
    // When FixedWing is finished, remove the // from each line below.
    // FixedWing w("Survey-1", 1.8);
    // w.status();
    // w.showWingspan();
    // w.glide();
    return 0;
}
