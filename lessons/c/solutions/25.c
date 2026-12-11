#include <stdio.h>

int main(void) {
    double target = 50.0;
    double current = 30.0;
    double kp = 0.4;

    for (int step = 1; step <= 5; step++) {
        double error = target - current;
        current = current + kp * error;
        printf("Step %d: %.1f m\n", step, current);
    }

    return 0;
}
