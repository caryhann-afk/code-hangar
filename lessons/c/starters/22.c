#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x05;

    // 1. If status & ARMED, print "Armed: yes"
    //    otherwise print "Armed: no"

    // 2. Same for GPS_FIX:  "GPS fix: yes" or "GPS fix: no"

    // 3. Same for LOW_BATT: "Low battery: yes" or "Low battery: no"

    return 0;
}
