#include <stdio.h>

int main(void) {
    int total_minutes = 125;

    int hours = total_minutes / 60;
    int minutes = total_minutes % 60;

    printf("%d minutes is %d hours and %d minutes\n", total_minutes, hours, minutes);

    return 0;
}
