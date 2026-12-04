#include <stdio.h>

void print_divider(void) {
    printf("----------\n");
}

int main(void) {
    print_divider();
    printf("Preflight\n");
    print_divider();
    printf("Taxi\n");
    print_divider();

    return 0;
}
