#include <stdio.h>

int main(void) {
    int total_seconds = 215;

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;

    printf("%d seconds is %d minutes and %d seconds\n", total_seconds, minutes, seconds);

    return 0;
}
