#include <stdio.h>

int main(void) {
    int scores[5] = {3000, 4500, 9500, 6000, 2500};

    int highest = scores[0];
    for (int i = 1; i < 5; i++) {
        if (scores[i] > highest) {
            highest = scores[i];
        }
    }
    printf("High score: %d\n", highest);

    return 0;
}
