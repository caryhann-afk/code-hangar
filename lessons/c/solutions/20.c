#include <stdio.h>

typedef struct {
    char tail[10];
    int seats;
    double fuel;
} Aircraft;

void show(Aircraft a) {
    printf("%s: %d seats, %.1f gal\n", a.tail, a.seats, a.fuel);
}

int main(void) {
    Aircraft fleet[2] = {
        {"N172SP", 4, 53.0},
        {"N9876A", 2, 24.5}
    };

    for (int i = 0; i < 2; i++) {
        show(fleet[i]);
    }

    return 0;
}
