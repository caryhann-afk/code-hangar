#include <stdio.h>
#include <string.h>

int main(void) {
    char drone_name[16];
    scanf("%15s", drone_name);

    printf("Drone name %s has %zu characters\n", drone_name, strlen(drone_name));

    return 0;
}
