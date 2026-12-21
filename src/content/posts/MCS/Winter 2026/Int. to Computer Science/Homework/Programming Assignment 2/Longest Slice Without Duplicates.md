---
title: "Longest Slice Without Duplicates"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**Programming Assignment 2 — UNIQLEN**

Given a nonempty string of printable ASCII characters, return the length of its longest contiguous slice with pairwise distinct characters. Indices start at zero. A slice $s[i:j)$ includes position $i$ and ends just before $j$.

| Input | One longest slice | Length |
| --- | --- | --- |
| <code>abcabcbb</code> | <code>abc</code> | 3 |
| <code>aabbcc</code> | <code>ab</code> | 2 |
| <code>gtit</code> | <code>gti</code> | 3 |
| <code>a</code> | <code>a</code> | 1 |

---

**Solution (Choosing the left endpoint)**

Fix the next index $j$. Suppose $s[L:j)$ is the longest duplicate-free suffix of the prefix processed so far. Adding $s[j]$ can create only one conflict, with its previous occurrence.

Store one plus the most recent position of each character in <code>after</code>. A zero means the character has not occurred. The earliest legal start for the new suffix is
$$
L'=\max\{L,\operatorname{after}[s[j]]\}.
$$

For <code>abba</code>, the second <code>b</code> moves the start to $2$. When the final <code>a</code> arrives, its earlier occurrence is already outside the window. Setting the start to $1$ would bring back both copies of <code>b</code>. Taking the maximum keeps the start at $2$.

**Specifications and pseudocode**

Write $D(i,j)$ for the predicate that all characters in $s[i:j)$ are distinct. The helper <code>advance</code> combines two lower bounds on the start. It is independent of character encoding and table storage.

~~~text
fun advance(left : nat, afterPrevious : nat) → start : nat
    require left and afterPrevious are nonnegative
    ensure  start is the least integer at least both arguments
    if afterPrevious > left then
        return afterPrevious
    else
        return left
    fi
end
~~~

The table uses ASCII codes $0,\ldots,127$. Only the printable codes $32,\ldots,126$ occur in the input.

~~~text
fun uniqlen(sentence : str) → r : nat
    require sentence is nonempty and contains only printable ASCII
    ensure  r = max { b - a : 0 ≤ a ≤ b ≤ len(sentence) and D(a,b) }

    after ← array of 128 zeros
    n ← len(sentence)
    left ← 0
    j ← 0
    r ← 0
    while j < n do
        invariant 0 ≤ left ≤ j ≤ n
        invariant after[c] records one past the last c before j, or 0
        invariant left is the least i with D(i,j)
        invariant r is the best length among slices ending at or before j
        c ← code(sentence[j])
        left ← advance(left, after[c])
        after[c] ← j + 1
        if j + 1 - left > r then
            r ← j + 1 - left
        fi
        j ← j + 1
    od
    return r
end
~~~

**Correctness**

- **Initialization**
  The empty prefix has only the empty suffix. Its start and best length are zero, and every table entry is zero.

- **Preservation**
  Let $p$ be the previous index of the new character, with $p=-1$ for a first occurrence. Any candidate start $i<L$ already gives a duplicate in $s[i:j)$, and any start $i\le p$ includes both $s[p]$ and $s[j]$ if $p\ge0$. Every candidate therefore satisfies $i\ge\max(L,p+1)$.

  At this lower bound the old part is a suffix of a duplicate-free slice and the earlier occurrence has been excluded. The new character can be appended safely. This proves that the chosen start gives the longest valid suffix ending at $j+1$. Recording $j+1$ restores the table. Comparing the suffix length with the old best covers every possible right endpoint seen so far.

- **Termination**
  The nonnegative quantity $n-j$ decreases by one. At $j=n$ the best length covers the entire input, as required.

**Execution traces**

The column marked <code>previous + 1</code> is read before updating the table. The last column keeps the best length over all rows.

**Trace 1 (A repeat outside the current window)**

The input <code>abba</code> tests whether the start can move backwards.

| $j$ | Character | Previous + 1 | New left | Current slice | Length | Best |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | a | 0 | 0 | a | 1 | 1 |
| 1 | b | 0 | 0 | ab | 2 | 2 |
| 2 | b | 2 | 2 | b | 1 | 2 |
| 3 | a | 1 | 2 | ba | 2 | 2 |

**Trace 2 (A longest slice beginning after zero)**

The input <code>dvdf</code> tests whether the algorithm preserves the valid suffix after a repeat. The unique longest slice is $s[1:4)$.

| $j$ | Character | Previous + 1 | New left | Current slice | Length | Best |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | d | 0 | 0 | d | 1 | 1 |
| 1 | v | 0 | 0 | dv | 2 | 2 |
| 2 | d | 1 | 1 | vd | 2 | 2 |
| 3 | f | 0 | 1 | vdf | 3 | 3 |

**C implementation**

The implementation uses the course <code>str</code> type and assumes that the length fits in <code>int</code>. The driver receives one argument and prints only the answer. Quote an argument containing spaces so the shell passes it as a single string.

<code>uniqlen.h</code>

~~~c
#ifndef UNIQLEN_H
#define UNIQLEN_H
#include "strlib.h"

/* Return the longest duplicate-free slice length of a nonempty
 * printable ASCII sentence whose length fits in int. */
int uniqlen(str sentence);
#endif
~~~

<code>uniqlen.c</code>

~~~c
#include "uniqlen.h"

/* Combine the old start and the first index after a prior occurrence.
 * Both indices are nonnegative. Return the earliest legal start. */
static int advance(int left, int after_previous) {
    return after_previous > left ? after_previous : left;
}

/* Find the longest duplicate-free slice of sentence.
 * Require a nonempty printable ASCII string with length fitting in int.
 * Return the maximum length without modifying sentence. */
int uniqlen(str sentence) {
    int after[128] = {0};  /* Zero denotes an unseen character. */
    int left = 0, best = 0;
    int n = len(sentence); /* Compute the length once. */

    for (int j = 0; j < n; ++j) {
        unsigned char c = (unsigned char)sentence[j];
        /* Read the old occurrence before recording this one. */
        left = advance(left, after[c]);
        after[c] = j + 1;
        /* The right endpoint is exclusive. */
        int width = j + 1 - left;
        if (width > best) best = width;
    }
    return best;
}
~~~

<code>main.c</code>

~~~c
#include <stdio.h>
#include "uniqlen.h"

/* Read one printable ASCII argument and print its answer.
 * Return 1 for missing, empty or extra arguments, 0 on success. */
int main(int argc, str argv[]) {
    if (argc != 2 || argv[1][0] == '\0') return 1;
    printf("%d\n", uniqlen(argv[1]));
    return 0;
}
~~~

**Running time and design choices**

The helper takes constant time and space. Calling <code>len</code> once costs $O(n)$. The loop makes $n$ iterations, each with one table lookup, one update and a constant number of comparisons. The complete function and driver therefore take $\Theta(n)$ time. The 128 table entries take $O(1)$ auxiliary space for fixed ASCII. The maximum possible answer is $95$, the number of printable codes including space.

To see the worst-case lower bound, consider a string consisting entirely of <code>a</code> with $n\ge2$. If an algorithm skips any position, replacing just that character with <code>b</code> changes the answer from one to two without changing any character the algorithm inspected. Every position must be examined on this input.

A simpler approach starts a fresh scan at every position. With an alphabet of size $A$, each such scan examines at most $A+1$ characters before stopping. The last-position table avoids those repeated scans and also works when the alphabet grows, provided the table representation changes accordingly.

---

**Submission checklist**

The course requires one ZIP with the driver, implementation, header, supplied string and array library files, and a PDF report. Include the team members and their actual contributions, the decomposition, contracts, pseudocode, invariants, complexity analysis, two justified traces and a reflection on design choices. Keep the full source listing in the source files. Every member should be able to explain why the left endpoint never moves backwards.
