#include <stdio.h>
#include <stdint.h>

uint8_t checksum(uint8_t data[], int n) {
    // 1. Start uint8_t sum at 0,
    //    XOR in every byte with a for loop,
    //    then return sum.
    return 0;
}

int main(void) {
    // Both packets arrived with the checksum 0x70.
    uint8_t packet1[3] = {0x12, 0x34, 0x56};
    uint8_t packet2[3] = {0x12, 0x35, 0x56};

    // 2. If checksum(packet1, 3) == 0x70, print "Packet 1: OK"
    //    otherwise print "Packet 1: damaged"

    // 3. Same for packet2: "Packet 2: OK" or "Packet 2: damaged"

    return 0;
}
