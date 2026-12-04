#include <stdio.h>

typedef struct {
    char tail[10];
    int seats;
    double fuel;
} Aircraft;

void show(Aircraft a) {
    // 1. Display:  N172SP: 4 seats, 53.0 gal
    //    Pattern:  "%s: %d seats, %.1f gal\n"
}

int main(void) {
    Aircraft fleet[2] = {
        {"N172SP", 4, 53.0},
        {"N9876A", 2, 24.5}
    };

    // 2. Loop over the fleet and call show(fleet[i]) for each aircraft

    return 0;
}
