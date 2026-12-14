---
title: "Week 7"
published: 2026-12-14
description: "Seven comparisons of C algorithms using operation counts, running times and asymptotic bounds."
tags: [MCS]
category: MCS
draft: false
image: ""
---

The worksheet uses <code>23 - Big O.zip</code>. Each exercise compares implementations of the same specification. Keep each implementation in its own task directory and use the corresponding header. All input sizes and exponents are nonnegative.

## Workshop Tasks

| Task | First approach | Alternative | Worst-case time |
| --- | --- | --- | --- |
| Sum to $n$ | Add terms | Pair terms | $\Theta(n)$ and $\Theta(1)$ |
| Primality | Count divisors | Stop early and lower the bound | $\Theta(n)$ down to $\Theta(\sqrt n)$ |
| Greatest common divisor | Descend through candidates | Take remainders | $O(m)$ and $O(1+\log m)$ for $m=\min(a,b)>0$ |
| Three consecutive odds | Slide a window | Count a streak | Both $\Theta(n)$ |
| Count a character | Recompute the length | Cache the length | $\Theta(n^2)$ and $\Theta(n)$ |
| Count distinct values | Compare earlier entries | Mark values | $O(n^2)$ and $\Theta(n+U)$ |
| Power | Multiply by the base | Square and halve | $\Theta(e)$ and $\Theta(1+\log e)$ for $e>0$ |

The bounds use fixed-width arithmetic. For distinct values, $U$ denotes the number of possible keys.

## Complete Implementation

### 1. Sum to n

Pair the sum $1+\cdots+n$ with its reversal. Each of the $n$ pairs sums to $n+1$. Use a wide type before computing $n+1$ or multiplying. The inputs in the worksheet fit in a 32-bit signed integer.

~~~c
#include "sum_to_n.h"

unsigned long long sum_loop(int n) {
    unsigned long long s = 0;
    for (int i = 0; i < n; ++i) s += i + 1;
    return s;
}

unsigned long long sum_gauss(int n) {
    unsigned long long x = n;
    return x * (x + 1) / 2;
}
~~~

Increasing $n$ by a factor of ten multiplies the loop count by ten. The formula always uses the same number of arithmetic operations.

### 2. Is Prime

For a composite number $n=ab$ with $1<a\le b$, we have $a\le\sqrt n$. The last loop must include the endpoint so that it tests $7$ for $49$. Comparing <code>d</code> with <code>n / d</code> avoids overflow in the square.

~~~c
#include "is_prime.h"

int prime_count(int n) {
    int count = 0;
    for (int d = 2; d < n; ++d) count += (n % d == 0);
    return n > 1 && count == 0;
}

int prime_early(int n) {
    for (int d = 2; d < n; ++d)
        if (n % d == 0) return 0;
    return n > 1;
}

int prime_half(int n) {
    for (int d = 2; d <= n / 2; ++d)
        if (n % d == 0) return 0;
    return n > 1;
}

int prime_sqrt(int n) {
    for (int d = 2; d <= n / d; ++d)
        if (n % d == 0) return 0;
    return n > 1;
}
~~~

On a large prime, halving the upper bound saves about half the divisions. On an even number greater than two, all three early exits succeed at $d=2$.

### 3. Greatest Common Divisor

Assume $a,b$ are not both zero. A common divisor of $a,b$ divides $a-qb$ for any integer $q$. Taking $q=\lfloor a/b\rfloor$ gives the remainder step, and adding back $qb$ proves the reverse implication.

~~~c
#include "gcd.h"

int gcd_trial(int a, int b) {
    if (a == 0) return b;
    if (b == 0) return a;
    int d = a < b ? a : b;
    while (a % d != 0 || b % d != 0) --d;
    return d;
}

int gcd_euclid(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}
~~~

For $(12,18)$, the trial algorithm tests $12,11,\ldots,6$. Euclid visits $(12,18),(18,12),(12,6),(6,0)$. Successive Fibonacci numbers give a long chain of quotients equal to one. In the last two examples the trial counts are $99,999,999$ and $102,334,155$, while Euclid needs $2$ and $39$ remainder steps.

### 4. Three Consecutive Odds

The helper checks the half-open interval $[\mathrm{begin},\mathrm{end})$. It returns true on the empty interval. The window calls it on at most three entries, so the inner loop has a constant bound. The streak stores the length of the odd suffix seen so far.

~~~c
#include "three_odds.h"

int allodds(arr(int) a, int begin, int end) {
    for (int i = begin; i < end; ++i)
        if (a[i] % 2 == 0) return 0;
    return 1;
}

int three_windows(arr(int) a, int size) {
    for (int i = 0; i < size - 2; ++i)
        if (allodds(a, i, i + 3)) return 1;
    return 0;
}

int three_streak(arr(int) a, int size) {
    int run = 0;
    for (int i = 0; i < size; ++i) {
        run = a[i] % 2 ? run + 1 : 0;
        if (run == 3) return 1;
    }
    return 0;
}
~~~

### 5. Count a Character

The course string library scans the string to find its terminating zero. The first loop calls <code>len</code> $n+1$ times, including the final condition. The second makes one pass for the length and another for the count.

~~~c
#include "count_char.h"

int count_repeated_len(str s, char target) {
    int total = 0;
    for (int i = 0; i < len(s); ++i)
        total += (s[i] == target);
    return total;
}

int count_cached_len(str s, char target) {
    int size = len(s), total = 0;
    for (int i = 0; i < size; ++i)
        total += (s[i] == target);
    return total;
}
~~~

### 6. Count Distinct Values

The first occurrence of each value contributes one to the answer. For distinct entries, comparing pairs takes $0+1+\cdots+(n-1)=n(n-1)/2$ comparisons. When every entry is the same, each later search stops at index zero.

The inputs satisfy $0\le a_i\le 10^6$. The second method uses $U=1,000,001$ bytes and scans the entire table. That fixed cost can dominate for small arrays.

~~~c
#include "count_distinct.h"
#include <stdlib.h>

int distinct_pairs(arr(int) a, int size) {
    int total = 0;
    for (int i = 0; i < size; ++i) {
        int j = 0;
        while (j < i && a[j] != a[i]) ++j;
        if (j == i) ++total;
    }
    return total;
}

int distinct_marks(arr(int) a, int size) {
    unsigned char *seen = calloc(MAX_VALUE + 1, sizeof *seen);
    if (!seen) exit(EXIT_FAILURE);
    for (int i = 0; i < size; ++i) seen[a[i]] = 1;
    int total = 0;
    for (int v = 0; v <= MAX_VALUE; ++v) total += seen[v];
    free(seen);
    return total;
}
~~~

### 7. Power

The empty product gives $a^0=1$, including $0^0$ in this exercise. Assume the answer fits in <code>unsigned long long</code>. In the fast version the invariant is $r k^e=a^b$ for the original base $a$ and exponent $b$. If $e$ is odd, move one factor $k$ into $r$ before halving the exponent.

~~~c
#include "power.h"

unsigned long long power_linear(int base, int exp) {
    unsigned long long r = 1;
    for (int i = 0; i < exp; ++i) r *= base;
    return r;
}

unsigned long long power_fast(int base, int exp) {
    unsigned long long r = 1, k = base;
    while (exp > 0) {
        if (exp % 2) r *= k;
        exp /= 2;
        if (exp > 0) k *= k;
    }
    return r;
}
~~~

For $2^{10}$, the triples $(r,k,e)$ go from $(1,2,10)$ to $(1,4,5)$, $(4,16,2)$, $(4,256,1)$ and finally $(1024,256,0)$. Skipping the last unused square avoids unnecessary overflow. The exponent $10^7$ needs only $24$ iterations in the fast version.

## Compilation and Execution

In the root of the extracted project, each task has a matching build target. The supplied examples use <code>-O0</code> to preserve the loops.

~~~bash
for task in sum_to_n is_prime gcd three_odds count_char count_distinct power
do
    make "$task" || exit 1
    for k in 1 2 3
    do
        "./$task.out" "example_$k" || exit 1
    done
done
~~~

## Results

The following local measurements use the inputs of the three prepared examples for each task, in order. Each row lists one common answer and the CPU times **in microseconds per call**, in the order of the functions above. The three-odds timings compare the two searches. The prime timings compare count, early exit, half and square root.

A separate test driver compiled the implementations with <code>-O0</code>, used a linear scan for <code>len</code> and checked every result. It timed short calls in batches and the longest cases individually. The small numbers include loop and checking overhead.

| Task and example | Input | Answer | Time per call (µs) |
| --- | --- | ---: | --- |
| Sum 1 | 10 | 55 | 0.01285 / 0.00218 |
| Sum 2 | 100000000 | 5000000050000000 | 122800 / 0.00218 |
| Sum 3 | 1000000000 | 500000000500000000 | 945500 / 0.00218 |
| Prime 1 | 17 | 1 | 0.01825 / 0.02284 / 0.01249 / 0.009 |
| Prime 2 | 100000007 | 1 | 94760 / 125800 / 62720 / 12.63 |
| Prime 3 | 100000008 | 0 | 94490 / 0.00345 / 0.00344 / 0.004 |
| GCD 1 | 12, 18 | 6 | 0.01282 / 0.00531 |
| GCD 2 | 100000000, 99999999 | 1 | 94890 / 0.00489 |
| GCD 3 | 165580141, 102334155 | 1 | 99080 / 0.1719 |
| Three odds 1 | [2, 1, 3, 5] | 1 | 0.01391 / 0.01093 |
| Three odds 2 | [1, 1, 2] repeated 100000 times | 0 | 1516 / 627.2 |
| Three odds 3 | Previous array ending in 1 | 1 | 1519 / 634.7 |
| Count character 1 | banana, a | 3 | 0.0528 / 0.01469 |
| Count character 2 | 8000 alternating a and b, target a | 4000 | 40370 / 12.51 |
| Count character 3 | 16000 alternating a and b, target a | 8000 | 163000 / 25.19 |
| Distinct 1 | 100 distinct keys | 100 | 7.667 / 989 |
| Distinct 2 | 1000 distinct keys | 1000 | 670.7 / 963.7 |
| Distinct 3 | 10000 distinct keys | 10000 | 63950 / 977.3 |
| Power 1 | 2, 10 | 1024 | 0.01305 / 0.01223 |
| Power 2 | 3, 20 | 3486784401 | 0.0226 / 0.01368 |
| Power 3 | 1, 10000000 | 1 | 9486 / 0.05131 |

For character counting, doubling the length from 8000 to 16000 multiplied the first time by about $4.04$ and the second by $2.01$. For distinct values, the pairwise method was faster at 1000 keys, but marking won at 10000. Both comparisons depend on the actual input and machine.

## Source Attribution

The worksheet is *Tutorial with computers 7*. The specifications and example inputs come from the seven task directories in <code>23 - Big O.zip</code>. The shared array and string headers credit Valentin Cassano and Santiago Figueira, © 2025, under GNU GPL version 3 or later.
