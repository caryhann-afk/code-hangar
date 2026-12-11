#include <stdio.h>

int main(void) {
    int batteries;
    int minutes;

    scanf("%d %d", &batteries, &minutes);
    printf("Total flight time: %d minutes\n", batteries * minutes);

    return 0;
}
