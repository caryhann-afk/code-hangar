#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

void show(Drone p) {
    printf("%s: battery %d, %.1f m\n", p.name, p.battery, p.altitude);
}

int main(void) {
    Drone fleet[2] = {
        {"Hawk", 82, 53.0},
        {"Bolt", 47, 24.5}
    };

    for (int i = 0; i < 2; i++) {
        show(fleet[i]);
    }

    return 0;
}
