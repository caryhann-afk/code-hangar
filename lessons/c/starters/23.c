#include <stdio.h>
#include <stdint.h>

int main(void) {
    // altitude (cm): bytes 0 and 1
    // battery (mV): bytes 2 and 3
    uint8_t packet[4] = {0x07, 0xD0, 0x40, 0x74};

    // 1. Join packet[0] and packet[1] into int alt_cm

    // 2. Print it in meters:
    //    "Altitude: 20.0 m"
    //    (printf pattern:  "Altitude: %.1f m\n"  with alt_cm / 100.0)

    // 3. Join packet[2] and packet[3] into int mv

    // 4. Print it in volts:
    //    "Battery: 16.50 V"
    //    (printf pattern:  "Battery: %.2f V\n"  with mv / 1000.0)

    return 0;
}
