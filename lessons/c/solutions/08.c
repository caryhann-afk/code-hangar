#include <stdio.h>

int main(void) {
    int battery;
    scanf("%d", &battery);

    if (battery < 20) {
        printf("Low battery! Land now.\n");
    } else {
        printf("Battery OK\n");
    }

    return 0;
}
