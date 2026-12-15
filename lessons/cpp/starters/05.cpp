#include <iostream>
#include <string>

class FlightSession {
private:
    std::string name;

public:
    // Constructor: runs when a FlightSession is made.
    FlightSession(std::string n) : name(n) {
        // 1. Print "Session start: <name>"
    }

    // Destructor: runs when the FlightSession goes away.
    ~FlightSession() {
        // 2. Print "Session end: <name>"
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
