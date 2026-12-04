#include <stdio.h>

int main(void) {
    int speed;
    int hours;

    scanf("%d %d", &speed, &hours);
    printf("Distance: %d nautical miles\n", speed * hours);

    return 0;
}
