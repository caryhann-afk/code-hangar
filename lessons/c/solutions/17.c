#include <stdio.h>

int main(void) {
    int altitude = 40;
    int *p = &altitude;     // p points to altitude

    printf("Altitude before: %d\n", altitude);

    *p = *p - 15;

    printf("Altitude after: %d\n", altitude);
    return 0;
}
