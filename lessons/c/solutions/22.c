#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x05;

    if (status & ARMED) {
        printf("Armed: yes\n");
    } else {
        printf("Armed: no\n");
    }

    if (status & GPS_FIX) {
        printf("GPS fix: yes\n");
    } else {
        printf("GPS fix: no\n");
    }

    if (status & LOW_BATT) {
        printf("Low battery: yes\n");
    } else {
        printf("Low battery: no\n");
    }

    return 0;
}
