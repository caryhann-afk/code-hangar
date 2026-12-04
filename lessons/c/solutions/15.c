#include <stdio.h>

int main(void) {
    int altitudes[5] = {3000, 4500, 9500, 6000, 2500};

    int highest = altitudes[0];
    for (int i = 1; i < 5; i++) {
        if (altitudes[i] > highest) {
            highest = altitudes[i];
        }
    }
    printf("Highest: %d feet\n", highest);

    return 0;
}
