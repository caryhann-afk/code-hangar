#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

void show(Drone p) {
    // 1. Print a line like:
    //    "Hawk: battery 82, 53.0 m"
    //    (printf pattern:  "%s: battery %d, %.1f m\n")
}

int main(void) {
    Drone fleet[2] = {
        {"Hawk", 82, 53.0},
        {"Bolt", 47, 24.5}
    };

    // 2. Loop over the fleet and call show(fleet[i]) for each drone

    return 0;
}
