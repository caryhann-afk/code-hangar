#include <stdio.h>
#include <string.h>

int main(void) {
    char callsign[16];
    scanf("%15s", callsign);

    printf("Callsign %s has %zu characters\n", callsign, strlen(callsign));

    return 0;
}
