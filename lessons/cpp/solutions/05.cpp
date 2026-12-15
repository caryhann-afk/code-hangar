#include <iostream>
#include <string>

class FlightSession {
private:
    std::string name;

public:
    FlightSession(std::string n) : name(n) {
        std::cout << "Session start: " << name << "\n";
    }

    ~FlightSession() {
        std::cout << "Session end: " << name << "\n";
    }
};

int main() {
    {
        FlightSession s("Hawk");
        std::cout << "Flying a survey\n";
    }
    std::cout << "Done\n";
    return 0;
}
