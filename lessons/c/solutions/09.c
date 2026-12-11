#include <stdio.h>

int main(void) {
    int signal;
    scanf("%d", &signal);

    if (signal >= 90) {
        printf("Excellent signal\n");
    } else if (signal >= 80) {
        printf("Good signal\n");
    } else if (signal >= 70) {
        printf("Weak signal\n");
    } else {
        printf("Return home\n");
    }

    return 0;
}
