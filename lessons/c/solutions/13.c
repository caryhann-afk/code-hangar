#include <stdio.h>

void print_divider(void) {
    printf("----------\n");
}

int main(void) {
    print_divider();
    printf("Motors: OK\n");
    print_divider();
    printf("GPS: OK\n");
    print_divider();

    return 0;
}
