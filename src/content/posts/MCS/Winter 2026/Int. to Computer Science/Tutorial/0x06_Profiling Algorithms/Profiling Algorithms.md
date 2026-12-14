---
title: "Profiling Algorithms"
published: 2026-12-14
description: "Measuring CPU time for divisor counting, three consecutive odd numbers and a majority search."
tags: [MCS]
category: MCS
draft: false
image: ""
---

The tutorial project <code>22 - Profiling.zip</code> compares the cost of a divisor test, a sliding window and a nested search for a majority. For each function, we measure the CPU time per call and observe how it changes when the input doubles.

## Algorithms

| Function | Input for the experiment | Work on that input |
| --- | --- | --- |
| <code>prime</code> | The number $n$ | $n$ divisibility tests |
| <code>threeodds</code> | $0,2,4,\ldots,2(n-1)$ | $n-2$ windows for $n\ge 3$ |
| <code>majority</code> | $0,1,\ldots,n-1$ | $n^2$ equality tests for $n\ge 2$ |

All five values of $n$ in the worksheet are composite. They still give a full scan because the divisor test counts every divisor from $1$ through $n$. A majority must occupy **more than half** the positions. In particular, two occurrences in an array of four do not suffice.

## Complete Implementation

Save the three definitions in <code>profiling.c</code>.

~~~c
#include "profiling.h"

int prime(int n) {
    int count = 0;
    for (long long d = 1; d <= n; ++d)
        count += (n % d == 0);
    return count == 2;
}

int threeodds(arr(int) a, int size) {
    for (int i = 0; i < size - 2; ++i)
        if (a[i] % 2 && a[i+1] % 2 && a[i+2] % 2)
            return 1;
    return 0;
}

int majority(arr(int) a, int size) {
    for (int i = 0; i < size; ++i) {
        int count = 0;
        for (int j = 0; j < size; ++j)
            count += (a[j] == a[i]);
        if (count > size / 2)
            return 1;
    }
    return 0;
}
~~~

## Measuring CPU Time

If $R$ calls take $C$ clock ticks, the mean time in seconds is

$$
t(n)=\frac{C}{R\cdot\text{CLOCKS\_PER\_SEC}},
\qquad
\rho(n)=\frac{t(n)}{t(n/2)}.
$$

The driver creates the arrays before starting the timer. The functions are compiled separately, and a volatile variable receives each answer. We can then check the results and keep the calls in the timed loop.

~~~c
#include "profiling.h"
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#ifndef REPEATS
#define REPEATS 10000
#endif
#ifndef MAJ_REPEATS
#define MAJ_REPEATS REPEATS
#endif

static volatile int answer;

static double measure(int task, int n, int *a, int reps) {
    clock_t start = clock();
    for (int i = 0; i < reps; ++i) {
        if (task == 0) answer = prime(n);
        else if (task == 1) answer = threeodds(a, n);
        else answer = majority(a, n);
    }
    clock_t end = clock();
    assert(answer == 0);
    if (start == (clock_t)-1 || end == (clock_t)-1)
        exit(EXIT_FAILURE);
    return (double)(end - start) / CLOCKS_PER_SEC / reps;
}

int main(void) {
    int test[] = {2, 3, 3, 5, 3};
    assert(!prime(1) && prime(2) && prime(17) && !prime(49));
    assert(!threeodds(test, 3) && threeodds(test, 4));
    assert(!majority(test, 4) && majority(test, 5));

    const char *name[] = {"prime", "threeodds", "majority"};
    for (int k = 0; k < 3; ++k) {
        double previous = 0;
        int reps = (k == 2) ? MAJ_REPEATS : REPEATS;
        for (int n = 1000; n <= 16000; n *= 2) {
            int *a = array(int, n);
            if (!a) return EXIT_FAILURE;
            for (int i = 0; i < n; ++i)
                a[i] = (k == 1) ? 2 * i : i;
            double t = measure(k, n, a, reps);
            printf("%-10s %5d  %.5e  ", name[k], n, t);
            if (previous > 0) printf("%.2f\n", t / previous);
            else puts("-");
            previous = t;
            free(a);
        }
    }
    return 0;
}
~~~

## Compilation and Execution

Save the driver as <code>timing.c</code>. The default is 10,000 calls for each entry. A short trial can use <code>-DMAJ_REPEATS=10</code> because a single call to <code>majority</code> at $n=16000$ already compares $256,000,000$ pairs.

~~~bash
cc -std=gnu99 -O2 -I. profiling.c timing.c -o timing
./timing
~~~

The bundled <code>strlib.h</code> declares a function called <code>index</code>. If Clang warns about that built-in name, add <code>-fno-builtin-index</code> to this command.

## Results

Each time below is the mean CPU time in seconds for 10,000 calls in one local run with <code>-O2</code>. Each ratio compares consecutive rows in the same column.

| $n$ | Prime | Ratio | Three odds | Ratio | Majority | Ratio |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1000 | 1.78260e-06 | - | 3.22500e-07 | - | 4.06638e-05 | - |
| 2000 | 2.57260e-06 | 1.44 | 6.38700e-07 | 1.98 | 1.69698e-04 | 4.17 |
| 4000 | 3.51420e-06 | 1.37 | 1.27190e-06 | 1.99 | 6.50522e-04 | 3.83 |
| 8000 | 5.38910e-06 | 1.53 | 2.53420e-06 | 1.99 | 2.57801e-03 | 3.96 |
| 16000 | 1.00705e-05 | 1.87 | 5.05290e-06 | 1.99 | 1.03167e-02 | 4.00 |

At the last doubling the ratios were $1.87$, $1.99$ and $4.00$. The divisor test varied most at the smaller sizes. The other two columns were close to the predicted ratios throughout.

## Interpretation

1. Doubling $n$ doubles the number of divisibility tests. The predicted ratio for <code>prime</code> is $2$.
2. With even inputs, each window fails on the first element. The ratio of the window counts is $(2n-2)/(n-2)$, which tends to $2$.
3. With distinct values, each of the $n$ candidates needs a full scan. There are $(2n)^2=4n^2$ comparisons at the next size, giving a predicted ratio of $4$.
4. The clock has finite resolution. Function calls, cache effects, compiler optimizations and changes in processor frequency also affect the measured ratios. Repeating the call reduces the rounding error in each mean.

## Source Attribution

The course project is distributed as <code>22 - Profiling.zip</code>. Its headers credit Valentin Cassano and Santiago Figueira, © 2025, under GNU GPL version 3 or later.
