#include <stdio.h>

int main(void) {
    int fuel = 40;
    int *p = &fuel;     // p points to fuel

    printf("Fuel before: %d\n", fuel);

    // Burn 15 gallons using ONLY the pointer p (don't write "fuel =")

    printf("Fuel after: %d\n", fuel);
    return 0;
}
