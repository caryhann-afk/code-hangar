#include <stdio.h>

int main(void) {
    int motors = 4;
    double height = 5.9;
    char heading = 'N';

    printf("Motors: %d\n", motors);
    printf("Height: %.1f meters\n", height);
    printf("Heading: %c\n", heading);

    return 0;
}
