#include <stdio.h>

#define LOW_BATTERY 30
#define DRAIN 12

int main(void) {
    int battery = 100;

    for (int minute = 1; minute <= 20; minute++) {
        battery -= DRAIN;
        printf("Minute %d: battery %d\n", minute, battery);
        if (battery <= LOW_BATTERY) {
            printf("Low battery! Returning home.\n");
            break;
        }
    }

    return 0;
}
