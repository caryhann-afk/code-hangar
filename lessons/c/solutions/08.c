#include <stdio.h>

int main(void) {
    int fuel;
    scanf("%d", &fuel);

    if (fuel < 20) {
        printf("Refuel before flight\n");
    } else {
        printf("Fuel OK\n");
    }

    return 0;
}
