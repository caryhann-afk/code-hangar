#include <stdio.h>

int main(void) {
    int coins = 40;
    int *p = &coins;     // p points to coins

    printf("Coins before: %d\n", coins);

    *p = *p - 15;

    printf("Coins after: %d\n", coins);
    return 0;
}
