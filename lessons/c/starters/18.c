#include <stdio.h>

void swap(int *x, int *y) {
    // 1. int temp gets *x
    // 2. *x gets *y
    // 3. *y gets temp
}

int main(void) {
    int a = 4;
    int b = 9;

    printf("Before: a = %d, b = %d\n", a, b);
    swap(&a, &b);
    printf("After: a = %d, b = %d\n", a, b);

    return 0;
}
