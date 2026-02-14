#include <ctype.h>

char encode_char(char c, int shift) {
    if (isalpha(c)) {
        char base = islower(c) ? 'a' : 'A';
        return (c - base + shift) % 26 + base;
    }
    return c;
}

void encode(char* str, int shift) {
    for (int i = 0; str[i] != '\0'; i++) {
        str[i] = encode_char(str[i], shift);
    }
}
