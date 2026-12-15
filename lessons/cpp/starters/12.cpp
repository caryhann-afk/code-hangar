#include <iostream>
#include <memory>
#include <vector>

class Sensor {
public:
    virtual void read() const = 0;
    virtual ~Sensor() {}
};

class Gps : public Sensor {
public:
    void read() const override { std::cout << "GPS: 14 satellites\n"; }
};

class Barometer : public Sensor {
public:
    void read() const override { std::cout << "Barometer: 1013 hPa\n"; }
};

int main() {
    // 1. Make a vector of unique_ptr<Sensor> called sensors.

    // 2. Add a Gps and a Barometer with std::make_unique.

    // 3. Loop over sensors and call read() on each.

    // 4. Make a second vector called backup, move sensors[0] into it,
    //    and call backup[0]->read().

    // 5. Print "Slot 0 empty: " and then yes if sensors[0] is nullptr, otherwise no.

    return 0;
}
