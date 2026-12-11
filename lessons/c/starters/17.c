#include <stdio.h>

int main(void) {
    int altitude = 40;
    int *p = &altitude;     // p points to altitude

    printf("Altitude before: %d\n", altitude);

    // Descend 15 meters using ONLY the pointer p (don't write "altitude =")

    printf("Altitude after: %d\n", altitude);
    return 0;
}
