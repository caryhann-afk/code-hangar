#include <stdio.h>
#include <string.h>

int main(void) {
    char username[16];
    scanf("%15s", username);

    printf("Username %s has %zu characters\n", username, strlen(username));

    return 0;
}
