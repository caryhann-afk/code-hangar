#include <stdio.h>

#define LOW_BATTERY 30
#define DRAIN 12

int main(void) {
    int battery = 100;

    // 1. Write a for loop where minute goes from 1 to 20.
    // 2. Inside: subtract DRAIN from battery, then print:
    //    "Minute 1: battery 88"
    //    (printf pattern:  "Minute %d: battery %d\n")
    // 3. Still inside: if battery <= LOW_BATTERY, print
    //    "Low battery! Returning home."
    //    and break out of the loop.

    return 0;
}
