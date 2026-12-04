#include <stdio.h>

int main(void) {
    int points;
    int total = 0;

    while (1) {
        scanf("%d", &points);
        if (points == 0) {
            break;
        }
        total += points;
    }
    printf("Total: %d\n", total);

    return 0;
}
