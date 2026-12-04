#include <stdio.h>

typedef struct {
    char name[10];
    int level;
    double health;
} Player;

void show(Player p) {
    // 1. Print a line like:
    //    "Nova: level 4, 53.0 HP"
    //    (printf pattern:  "%s: level %d, %.1f HP\n")
}

int main(void) {
    Player team[2] = {
        {"Nova", 4, 53.0},
        {"Rex", 2, 24.5}
    };

    // 2. Loop over the team and call show(team[i]) for each player

    return 0;
}
