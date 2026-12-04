#include <stdio.h>

typedef struct {
    char name[10];
    int level;
    double health;
} Player;

void show(Player p) {
    printf("%s: level %d, %.1f HP\n", p.name, p.level, p.health);
}

int main(void) {
    Player team[2] = {
        {"Nova", 4, 53.0},
        {"Rex", 2, 24.5}
    };

    for (int i = 0; i < 2; i++) {
        show(team[i]);
    }

    return 0;
}
