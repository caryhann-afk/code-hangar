#include <stdio.h>
#include <stdint.h>

uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}

int main(void) {
    // Both packets arrived with the checksum 0x70.
    uint8_t packet1[3] = {0x12, 0x34, 0x56};
    uint8_t packet2[3] = {0x12, 0x35, 0x56};

    if (checksum(packet1, 3) == 0x70) {
        printf("Packet 1: OK\n");
    } else {
        printf("Packet 1: damaged\n");
    }

    if (checksum(packet2, 3) == 0x70) {
        printf("Packet 2: OK\n");
    } else {
        printf("Packet 2: damaged\n");
    }

    return 0;
}
