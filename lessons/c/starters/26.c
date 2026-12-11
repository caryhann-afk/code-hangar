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

    // 1. Loop over every entry. If its altitude > MAX_ALTITUDE, print:
    //    "Warning at 30 s: 124 m is above 121 m"
    //    (printf pattern:  "Warning at %d s: %d m is above %d m\n")

    // 2. Find the highest altitude and print:
    //    "Max altitude: 124 m"

    // 3. Work out log[0].battery - log[n - 1].battery and print:
    //    "Battery used: 29 percent"

    return 0;
}
