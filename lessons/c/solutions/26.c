#include <stdio.h>

#define MAX_ENTRIES 50
#define MAX_ALTITUDE 121

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[MAX_ENTRIES];
    int n;

    // Reading the log is done for you:
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d %d", &log[i].time, &log[i].altitude, &log[i].battery);
    }

    for (int i = 0; i < n; i++) {
        if (log[i].altitude > MAX_ALTITUDE) {
            printf("Warning at %d s: %d m is above %d m\n",
                   log[i].time, log[i].altitude, MAX_ALTITUDE);
        }
    }

    int max = log[0].altitude;
    for (int i = 1; i < n; i++) {
        if (log[i].altitude > max) {
            max = log[i].altitude;
        }
    }
    printf("Max altitude: %d m\n", max);

    int used = log[0].battery - log[n - 1].battery;
    printf("Battery used: %d percent\n", used);

    return 0;
}
