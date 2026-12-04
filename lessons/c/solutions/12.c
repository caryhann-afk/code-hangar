#include <stdio.h>

int main(void) {
    int amount;
    int total = 0;

    while (1) {
        scanf("%d", &amount);
        if (amount == 0) {
            break;
        }
        total += amount;
    }
    printf("Total: %d\n", total);

    return 0;
}
