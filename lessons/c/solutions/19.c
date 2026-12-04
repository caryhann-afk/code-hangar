#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int *values = malloc(n * sizeof(int));
    if (values == NULL) {
        printf("Out of memory\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
    }

    for (int i = n - 1; i >= 0; i--) {
        printf("%d", values[i]);
        if (i > 0) {
            printf(" ");
        }
    }
    printf("\n");

    free(values);
    return 0;
}
