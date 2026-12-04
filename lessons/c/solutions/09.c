#include <stdio.h>

int main(void) {
    int wind;
    scanf("%d", &wind);

    if (wind < 10) {
        printf("Calm\n");
    } else if (wind <= 20) {
        printf("Breezy\n");
    } else {
        printf("Too windy to fly\n");
    }

    return 0;
}
