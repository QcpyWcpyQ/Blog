---
title: "Week 6"
published: 2026-12-14
description: "C workshop exercises on parsing arrays and matrices, summing entries and computing products."
tags: [MCS]
category: MCS
draft: false
image: ""
---

The worksheet uses <code>21 - Arrays.zip</code>. Put the six functions in <code>array.c</code> and the tests in a separate file. The header supplies <code>arr(int)</code> for a pointer to an integer and <code>mtx(int)</code> for a pointer to an array of row pointers.

## Workshop Tasks

1. Read an array from a string of space-separated integers.
2. Read a matrix one row at a time. A semicolon separates consecutive rows.
3. Sum the entries of an array.
4. Use the row sums to compute the matrix sum.
5. Multiply two arrays of the same length entry by entry.
6. Multiply two matrices with compatible dimensions.

## Function Summary

| Function | Example | Result |
| --- | --- | --- |
| <code>str2arr</code> | <code>"3 1 4 1 5"</code> | $[3,1,4,1,5]$ |
| <code>str2mtx</code> | <code>"1 2 3; 4 5 6;"</code> | $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ |
| <code>arraysum</code> | $[-1,2,-3]$ | $-2$ |
| <code>matsum</code> | The matrix above | $21$ |
| <code>arrproduct</code> | $[1,2,3]$ and $[4,5,6]$ | $[4,10,18]$ |
| <code>matproduct</code> | An $m\times n$ matrix and an $n\times p$ matrix | An $m\times p$ matrix |

## Complete Implementation

The caller supplies the dimensions and the destination storage. We assume the input matches the given dimensions, the output is separate from both inputs and the arithmetic fits in <code>int</code>.

~~~c
#include "array.h"
#include <ctype.h>
#include <stdlib.h>

static str read_row(str p, arr(int) a, int size) {
    for (int i = 0; i < size; ++i) {
        char *next;
        a[i] = (int)strtol(p, &next, 10);
        p = next;
    }
    return p;
}

arr(int) str2arr(str desc, arr(int) a, int size) {
    read_row(desc, a, size);
    return a;
}

mtx(int) str2mtx(str desc, mtx(int) m, int rows, int cols) {
    str p = desc;
    for (int i = 0; i < rows; ++i) {
        p = read_row(p, m[i], cols);
        while (isspace((unsigned char)*p)) ++p;
        if (*p == ';') ++p;
    }
    return m;
}

int arraysum(arr(int) a, int size) {
    int total = 0;
    for (int i = 0; i < size; ++i) total += a[i];
    return total;
}

int matsum(mtx(int) m, int rows, int columns) {
    int total = 0;
    for (int i = 0; i < rows; ++i)
        total += arraysum(m[i], columns);
    return total;
}

arr(int) arrproduct(arr(int) a, int size_a, arr(int) b,
                    int size_b, arr(int) c) {
    if (size_a != size_b) return NULL;
    for (int k = 0; k < size_a; ++k) c[k] = a[k] * b[k];
    return c;
}

mtx(int) matproduct(mtx(int) a, int rows_a, int columns_a,
                    mtx(int) b, int rows_b, int columns_b,
                    mtx(int) c) {
    if (columns_a != rows_b) return NULL;
    for (int i = 0; i < rows_a; ++i) {
        for (int j = 0; j < columns_b; ++j) {
            int sum = 0;
            for (int k = 0; k < columns_a; ++k)
                sum += a[i][k] * b[k][j];
            c[i][j] = sum;
        }
    }
    return c;
}
~~~

## Implementation Notes

- <code>strtol</code> skips leading whitespace, reads a signed decimal integer and sets <code>next</code> to the first unread character. The row helper returns this position, so the matrix parser can consume the separator without copying the row.
- Each row pointer can be passed directly to <code>arraysum</code>. Summing the rows of an $m\times n$ matrix takes $\Theta(mn)$ time.
- For a matrix product, each entry needs its own accumulator. The loop over $k$ computes $c_{ij}=\sum_{k=0}^{n-1}a_{ik}b_{kj}$. There are $mp$ entries, so the work is $\Theta(mnp)$.

For example, the top right entry below is $1\cdot 8+2\cdot 10+3\cdot 12=64$.

$$
\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}
\begin{pmatrix}7&8\\9&10\\11&12\end{pmatrix}
=\begin{pmatrix}58&64\\139&154\end{pmatrix}.
$$

## Test Driver

The test file <code>test_array.c</code> uses local arrays for the rows. An array of pointers to those rows has the layout expected by <code>mtx(int)</code>.

~~~c
#include "array.h"
#include <assert.h>
#include <stdio.h>

int main(void) {
    int a[3], b[] = {4, 5, 6}, c[3];
    assert(str2arr("-1 2 -3", a, 3) == a);
    assert(arraysum(a, 3) == -2);
    assert(arrproduct(a, 3, b, 3, c) == c);
    assert(c[0] == -4 && c[1] == 10 && c[2] == -18);

    int x[2][3], y[3][2], z[2][2];
    int *A[] = {x[0], x[1]};
    int *B[] = {y[0], y[1], y[2]};
    int *C[] = {z[0], z[1]};
    assert(str2mtx("1 2 3; 4 5 6;", A, 2, 3) == A);
    assert(str2mtx("7 8; 9 10; 11 12", B, 3, 2) == B);
    assert(matsum(A, 2, 3) == 21);
    assert(matproduct(A, 2, 3, B, 3, 2, C) == C);
    assert(C[0][0] == 58 && C[0][1] == 64);
    assert(C[1][0] == 139 && C[1][1] == 154);
    puts("All array tests passed.");
    return 0;
}
~~~

## Compilation and Execution

~~~bash
cc -I. -std=gnu99 -Wall -Wextra array.c test_array.c -o test_array
./test_array
~~~

The expected output is

~~~text
All array tests passed.
~~~

## Source Attribution

The worksheet is *Tutorial with computers 6*. The headers in <code>21 - Arrays.zip</code> credit Valentin Cassano and Santiago Figueira, © 2025, under GNU GPL version 3 or later.
