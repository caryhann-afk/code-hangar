#include <stdio.h>

int main(void) {
    int meters;
    int total = 0;

    while (1) {
        scanf("%d", &meters);
        if (meters == 0) {
            break;
        }
        total += meters;
    }
    printf("Total: %d meters\n", total);

    return 0;
}
