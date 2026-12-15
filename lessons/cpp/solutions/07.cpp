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

class FixedWing : public Aircraft {
    double wingspan = 0;

public:
    FixedWing(std::string n, double w) : Aircraft(n), wingspan(w) {}

    void showWingspan() const {
        std::cout << "Wingspan: " << wingspan << " m\n";
    }

    void glide() const {
        std::cout << name << " gliding\n";
    }
};

int main() {
    FixedWing w("Survey-1", 1.8);
    w.status();
    w.showWingspan();
    w.glide();
    return 0;
}
