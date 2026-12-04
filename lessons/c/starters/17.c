#include <stdio.h>

int main(void) {
    int coins = 40;
    int *p = &coins;     // p points to coins

    printf("Coins before: %d\n", coins);

    // Spend 15 coins using ONLY the pointer p (don't write "coins =")

    printf("Coins after: %d\n", coins);
    return 0;
}
