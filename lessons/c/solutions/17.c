#include <stdio.h>

int main(void) {
    int fuel = 40;
    int *p = &fuel;     // p points to fuel

    printf("Fuel before: %d\n", fuel);

    *p = *p - 15;

    printf("Fuel after: %d\n", fuel);
    return 0;
}
