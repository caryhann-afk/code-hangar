#include <stdio.h>
#include <stdint.h>

int main(void) {
    // altitude (cm): bytes 0 and 1
    // battery (mV): bytes 2 and 3
    uint8_t packet[4] = {0x07, 0xD0, 0x40, 0x74};

    int alt_cm = (packet[0] << 8) | packet[1];
    printf("Altitude: %.1f m\n", alt_cm / 100.0);

    int mv = (packet[2] << 8) | packet[3];
    printf("Battery: %.2f V\n", mv / 1000.0);

    return 0;
}
