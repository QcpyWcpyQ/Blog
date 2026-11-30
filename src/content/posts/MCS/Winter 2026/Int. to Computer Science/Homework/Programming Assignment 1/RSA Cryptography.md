---
title: "RSA Cryptography"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

## Programming Assignment 1 — RSA Cryptography

Alice wants to send Bob a message over a public channel. Bob generates a public key $(n,e)$ and a private key $(n,d)$, shares the public key, and retains the private key. Alice encrypts her message with Bob's public key. Bob decrypts it with his private key. To send a message in the other direction, Bob uses Alice's public key.

Complete the project in a group. Every member must be able to present and defend the design and implementation.

## Problem and constraints

1. **Key generation.** Given distinct primes $p,q\le31$ with $pq>255$, compute $n=pq$ and $\varphi=(p-1)(q-1)$. The input exponent satisfies $1<e<\varphi$ and $\gcd(e,\varphi)=1$. Find the smallest $1\le d<\varphi$ satisfying $ed\bmod\varphi=1$ by searching in increasing order. Return the two lines shown below.
2. **Encryption.** Convert each printable ASCII character (32–126) to its code $m$, compute $c=m^e\bmod n$, and append exactly three decimal digits. Preserve leading zeros. A message of length $L$ produces $3L$ digits without separators.
3. **Decryption.** Read blocks of three digits, recover their numerical values by decimal accumulation, compute $m=c^d\bmod n$, and append the corresponding character.
4. **Implementation.** Assume valid command-line inputs. Use standard C *int* for arithmetic and the course's *str* type from *strlib.h* for strings. Compute powers with a multiplication loop that reduces modulo $n$ at each step. Use no power function, big-integer package, or cryptography library. Only the drivers' *main* functions may print, using *printf* or *fprintf*.

## Solution

### Specifications and pseudocode

~~~text
fun pow_mod(base, exponent, n: nat) → r: nat
  require: n is a valid modulus and exponent ≥ 0
  r := 1
  for i in [0:exponent) do
    r := (r × (base mod n)) mod n
  endfor
  ensure: 0 ≤ r < n and r = base^exponent mod n

fun write_number(out: writable character span, v: nat) → used: nat
  require: v < 1000 and out has at least three available positions
  used := 0
  if v ≥ 100 then out[used] := '0' + v div 100; used := used + 1 endif
  if v ≥ 10 then out[used] := '0' + ((v div 10) mod 10); used := used + 1 endif
  out[used] := '0' + (v mod 10)
  used := used + 1
  ensure: out[0:used) is the decimal form of v, with a single digit for zero

fun make_keys(p, q, e: nat) → result: str
  require: the prime, modulus, and exponent conditions above
  n := p × q
  phi := (p − 1) × (q − 1)
  d := 1
  while (e × d) mod phi ≠ 1 do d := d + 1 endwhile
  write "public ", n, " ", e, newline, "private ", n, " ", d to result
    using write_number for each decimal field
  ensure: the two lines encode (n,e) and (n,d), with the least valid d

fun encrypt(message: str, n, e: nat) → result: str
  require: printable ASCII message and a valid public key
  result := empty string
  for each character ch in message do
    c := pow_mod(ASCII(ch), e, n)
    append digit(c div 100), digit((c div 10) mod 10), digit(c mod 10)
      to result, where digit(v) is the character '0' + v
  endfor
  ensure: each input character contributes its three-digit encrypted block in order

fun decrypt(ciphertext: str, n, d: nat) → result: str
  require: ciphertext was encrypted under the matching public key
  result := empty string
  for each consecutive three-character block in ciphertext do
    v := 0
    for each character a in the block do v := 10 × v + (a − '0') endfor
    append the character with code pow_mod(v, d, n) to result
  endfor
  ensure: result is the original plaintext
~~~

### Invariants and correctness

- **Search for the inverse.** Before testing $d$, none of $1,\ldots,d-1$ satisfies the congruence. Coprimality guarantees exactly one inverse modulo $\varphi$, so increasing $d$ finds the required representative.
- **Modular power.** After $i$ multiplications the residue is $\mathrm{base}^i\bmod n$. Multiplying the residue by the reduced base and taking the remainder preserves this invariant. For the allowed distinct primes $n\le31\cdot29=899$. Every intermediate product is below one million and fits the course's 32-bit *int*. Computing the unreduced power first could overflow.
- **Block construction.** After processing $i$ plaintext characters, the first $3i$ output positions hold exactly their ciphertext blocks. The hundreds, tens, and units of $c$ occupy fixed positions even when one is zero. A space has ASCII code 32 and contributes a block just like a letter.
- **Block parsing.** After reading $j$ digits of a block, $v$ is the integer denoted by that prefix. Multiplication by ten shifts its decimal places and adding the next digit completes the next prefix. After $i$ blocks, the output has exactly $i$ recovered characters.
- **Recovery.** Write $ed=1+k(p-1)(q-1)$. Modulo $p$, if $p$ divides $m$, both $m^{ed}$ and $m$ are zero. Otherwise Fermat's little theorem gives $m^{ed}\equiv m\pmod p$. The same argument applies modulo $q$. The Chinese remainder theorem gives $m^{ed}\equiv m\pmod{pq}$. Because $0\le m<n$, decryption recovers the original code exactly.

### Execution traces

For *make_keys(17,19,5)*, $n=323$ and $\varphi=288$. The tested residues are $5,10,15,\ldots$ reduced modulo 288. To locate the first hit, write $5d=1+288k$. The smallest nonnegative $k$ giving a multiple of 5 is $3$, so $d=(1+864)/5=173$. The test at $d=172$ gives 284 and the test at 173 gives 1.

The message *Hi!* exercises two letter cases, punctuation, and leading zeros. The five intermediate residues are the successive results of the encryption loop. For decryption, the three accumulator values are followed by the result of modular exponentiation with exponent 173.

| Character | ASCII | Encryption residues | Output block | Parsing | Recovered code |
| --- | ---: | --- | --- | --- | ---: |
| H | 72 | 72, 16, 183, 256, 21 | 021 | 0, 2, 21 | 72 |
| i | 105 | 105, 43, 316, 234, 22 | 022 | 0, 2, 22 | 105 |
| ! | 33 | 33, 120, 84, 188, 67 | 067 | 0, 6, 67 | 33 |

The exponents serve different roles. The public exponent defines encryption, and its modular inverse reverses that operation for the key owner. The particular exponents need not always have distinct numerical values. These tiny primes can be factored by trial division, and each occurrence of the same character produces the same three digits. This exercise illustrates the mathematics of RSA and provides no practical message security.

### C implementation

The following files form one implementation. The minimal *strlib.h* supplies the same string type used in the tutorial.

#### strlib.h

~~~c
#ifndef STRLIB_H
#define STRLIB_H

typedef char *str;

#endif
~~~

#### rsa.h

~~~c
#ifndef RSA_H
#define RSA_H

#include "strlib.h"

str make_keys(int p, int q, int e);
str encrypt(str message, int n, int e);
str decrypt(str ciphertext, int n, int d);

#endif
~~~

#### rsa.c

~~~c
#include "rsa.h"
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

/* Return base^exponent modulo n for nonnegative operands and 255 < n < 1000. */
static int pow_mod(int base, int exponent, int n)
{
    int residue = 1;
    base %= n;
    for (int step = 0; step < exponent; ++step) {
        residue = residue * base % n;
    }
    return residue;
}

/* Write a natural number below 1000 at out, most significant digit first.
   The caller provides space for three digits. Return the number written. */
static size_t write_number(str out, int value)
{
    size_t used = 0;
    if (value >= 100) out[used++] = (char)('0' + value / 100);
    if (value >= 10) out[used++] = (char)('0' + value / 10 % 10);
    out[used++] = (char)('0' + value % 10);
    return used;
}

/* Build the two key lines. The inputs satisfy the assignment's prime and
   coprimality conditions. Return an owned string, or NULL on allocation failure. */
str make_keys(int p, int q, int e)
{
    int n = p * q;
    int phi = (p - 1) * (q - 1);
    int d = 1;
    while (e * d % phi != 1) ++d;

    /* Both labels, separators, four three-digit fields and a terminator fit. */
    str keys = malloc(32);
    if (keys == NULL) return NULL;
    memcpy(keys, "public ", 7);
    size_t used = 7;
    used += write_number(keys + used, n);
    keys[used++] = ' ';
    used += write_number(keys + used, e);
    memcpy(keys + used, "\nprivate ", 9);
    used += 9;
    used += write_number(keys + used, n);
    keys[used++] = ' ';
    used += write_number(keys + used, d);
    keys[used] = '\0';
    return keys;
}

/* Encrypt printable ASCII with public key (n,e). Return an owned digit
   string, or NULL if the necessary storage cannot be allocated. */
str encrypt(str message, int n, int e)
{
    size_t length = strlen(message);
    if (length > (SIZE_MAX - 1) / 3) return NULL;
    str digits = malloc(3 * length + 1);
    if (digits == NULL) return NULL;

    for (size_t i = 0; i < length; ++i) {
        int c = pow_mod((unsigned char)message[i], e, n);
        /* Always write three positions, including zero hundreds and tens. */
        digits[3*i]     = (char)('0' + c / 100);
        digits[3*i + 1] = (char)('0' + c / 10 % 10);
        digits[3*i + 2] = (char)('0' + c % 10);
    }
    digits[3 * length] = '\0';
    return digits;
}

/* Decrypt valid three-digit blocks with the matching private key (n,d).
   Return an owned printable ASCII string, or NULL on allocation failure. */
str decrypt(str ciphertext, int n, int d)
{
    size_t blocks = strlen(ciphertext) / 3;
    str message = malloc(blocks + 1);
    if (message == NULL) return NULL;

    for (size_t i = 0; i < blocks; ++i) {
        int value = 0;
        for (size_t j = 0; j < 3; ++j) {
            value = 10 * value + (ciphertext[3*i + j] - '0');
        }
        message[i] = (char)pow_mod(value, d, n);
    }
    message[blocks] = '\0';
    return message;
}
~~~

#### keygen.c

~~~c
#include "rsa.h"
#include <stdio.h>
#include <stdlib.h>

/* Read p q e from a valid command line. Print the result to stdout
   and release it. Return success or a failure status if allocation fails. */
int main(int argc, char **argv)
{
    (void)argc;
    str result = make_keys(atoi(argv[1]), atoi(argv[2]), atoi(argv[3]));
    if (result == NULL) return EXIT_FAILURE;
    printf("%s\n", result);
    free(result);
    return EXIT_SUCCESS;
}
~~~

#### encrypt.c

~~~c
#include "rsa.h"
#include <stdio.h>
#include <stdlib.h>

/* Read n e message from a valid command line. Print the result to stdout
   and release it. Return success or a failure status if allocation fails. */
int main(int argc, char **argv)
{
    (void)argc;
    str result = encrypt(argv[3], atoi(argv[1]), atoi(argv[2]));
    if (result == NULL) return EXIT_FAILURE;
    printf("%s\n", result);
    free(result);
    return EXIT_SUCCESS;
}
~~~

#### decrypt.c

~~~c
#include "rsa.h"
#include <stdio.h>
#include <stdlib.h>

/* Read n d ciphertext from a valid command line. Print the result to stdout
   and release it. Return success or a failure status if allocation fails. */
int main(int argc, char **argv)
{
    (void)argc;
    str result = decrypt(argv[3], atoi(argv[1]), atoi(argv[2]));
    if (result == NULL) return EXIT_FAILURE;
    printf("%s\n", result);
    free(result);
    return EXIT_SUCCESS;
}
~~~

### Compilation and execution

~~~sh
cc -std=c17 -Wall -Wextra -pedantic keygen.c rsa.c -o keygen
cc -std=c17 -Wall -Wextra -pedantic encrypt.c rsa.c -o encrypt
cc -std=c17 -Wall -Wextra -pedantic decrypt.c rsa.c -o decrypt
~~~

~~~text
$ ./keygen 17 19 5
public 323 5
private 323 173

$ ./encrypt 323 5 'Hi!'
021022067
$ ./decrypt 323 173 021022067
Hi!

$ ./encrypt 323 5 'A a0!?'
012223241250067309
$ ./decrypt 323 173 012223241250067309
A a0!?
~~~

The three drivers take the arguments shown above and print the result to standard output. Quoting the message preserves spaces and punctuation as a single shell argument.

## Submission

Submit one ZIP containing all files needed to compile and run the three programs on a standard Unix system, including *keygen.c*, *encrypt.c*, *decrypt.c*, *rsa.c*, and *rsa.h*, together with *report.pdf*. Document the purpose, arguments, return value, and assumptions of each function. Use clear variable names, explain implementation steps in comments, and keep the programs easy to test. The assignment deducts points for unmet requirements.

The PDF report must identify the actual members by name and student ID and describe each contribution. Include pseudocode and require/ensure clauses for every algorithm and helper, the four loop or construction invariants, the implementation explanation, the key-generation and message traces with input justification, and the reflection on the two keys and practical security. Use short excerpts only where needed for explanation. A report and pseudocode are required for grading.

Source: *Programming Assignment 1: RSA Cryptography*, Winter 2026, Guangdong Technion–Israel Institute of Technology. Copyright © 2026 Valentin Cassano and Santiago Figueira.
