#include <stdio.h>

double m_to_ft(double m) {
    return m * 3.28084;
}

int main(void) {
    printf("%.1f m = %.1f ft\n", 100.0, m_to_ft(100));
    printf("%.1f m = %.1f ft\n", 120.0, m_to_ft(120));

    return 0;
}
