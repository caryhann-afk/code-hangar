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
    std::vector<std::unique_ptr<Sensor>> sensors;
    sensors.push_back(std::make_unique<Gps>());
    sensors.push_back(std::make_unique<Barometer>());

    for (const auto &s : sensors) {
        s->read();
    }

    std::vector<std::unique_ptr<Sensor>> backup;
    backup.push_back(std::move(sensors[0]));
    backup[0]->read();

    std::cout << "Slot 0 empty: " << (sensors[0] == nullptr ? "yes" : "no") << "\n";

    return 0;
}
