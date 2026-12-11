#include <stdio.h>

int main(void) {
    int altitudes[5] = {12, 48, 117, 86, 20};

    int highest = altitudes[0];
    for (int i = 1; i < 5; i++) {
        if (altitudes[i] > highest) {
            highest = altitudes[i];
        }
    }
    printf("Max altitude: %d m\n", highest);

    return 0;
}
