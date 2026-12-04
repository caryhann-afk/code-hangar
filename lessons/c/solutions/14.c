#include <stdio.h>

double c_to_f(double c) {
    return c * 9 / 5 + 32;
}

int main(void) {
    printf("%.1f C = %.1f F\n", 15.0, c_to_f(15));
    printf("%.1f C = %.1f F\n", -5.0, c_to_f(-5));

    return 0;
}
