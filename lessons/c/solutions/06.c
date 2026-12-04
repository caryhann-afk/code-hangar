#include <stdio.h>

int main(void) {
    int pizzas;
    int slices;

    scanf("%d %d", &pizzas, &slices);
    printf("Total slices: %d\n", pizzas * slices);

    return 0;
}
