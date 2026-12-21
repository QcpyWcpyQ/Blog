---
title: "Week 8"
published: 2026-12-21
description: "Recursive C functions, call stack traces and the Towers of Hanoi."
tags: [MCS]
category: MCS
draft: false
image: ""
---

The Lab 8 worksheet uses <code>24 - Recursion.zip</code>. Its four tasks are power, three consecutive odd entries, Fibonacci and the Towers of Hanoi. The numbering below follows the seven functions in the project README. Tasks 1, 3 and 4 are additional practice.

---

**Workshop Tasks**

Each recursive call must reduce a nonnegative quantity. The base case returns an answer without another call. Assume that every arithmetic result fits in <code>int</code> and that the call stack can hold the active frames.

| Task | Smaller input | Base case | Worst-case time | Stack depth |
| --- | --- | --- | --- | --- |
| 1. Factorial | $n-1$ | $0!=1$ | $\Theta(n+1)$ | $n+1$ |
| 2. Power | $b-1$ | $a^0=1$ | $\Theta(b+1)$ | $b+1$ |
| 3. Character search | One fewer character | Empty suffix | $\Theta(m+1)$ | At most $m+1$ |
| 4. Reversal | Two fewer entries | Length zero or one | $\Theta(m+1)$ | $\lfloor m/2\rfloor+1$ |
| 5. Three consecutive odds | One fewer entry | Fewer than three remain | $\Theta(m+1)$ | $O(m+1)$ |
| 6. Fibonacci | $n-1$ and $n-2$ | $F_0=0$, $F_1=1$ | $\Theta(\varphi^n)$ | $O(n+1)$ |
| 7. Towers of Hanoi | Two towers of height $n-1$ | Empty tower | $\Theta(2^n)$ | $n+1$ |

Here $m$ is the initial slice length and $\varphi=(1+\sqrt5)/2$. Stack depth counts active calls before compiler optimizations. Each move in Task 7 counts as one output operation.

---

**Complete Implementation**

Use the declarations from <code>recursion.h</code> in <code>recursion.c</code>. The handout calls Task 2 <code>pow</code>. Its declared C name is <code>pow_rec</code>.

**1–2. Factorial and power**

At each level, leave one multiplication pending until the smaller call returns. The convention for exponent zero gives <code>pow_rec(0, 0) == 1</code>.

~~~c
#include "recursion.h"
#include <stdio.h>

/* require: n >= 0
 * ensure: return n factorial */
int fact(int n) {
    if (n == 0) return 1;
    return n * fact(n - 1);
}

/* require: a >= 0 and b >= 0
 * ensure: return a to the power b */
int pow_rec(int a, int b) {
    if (b == 0) return 1;
    return a * pow_rec(a, b - 1);
}
~~~

For <code>fact(4)</code>, the active arguments grow from $4$ to $4,3,2,1,0$. Returning through the five frames gives $1,1,2,6,24$. For <code>pow_rec(2, 3)</code> the return values are $1,2,4,8$.

**3–4. Search and reversal**

For a string, the null terminator marks the empty suffix. Testing that character first also prevents a search for the terminator itself from reporting a match inside the slice. For an array, the right endpoint is exclusive, so the last index of a nonempty slice is $j-1$.

~~~c
/* require: s is null-terminated and 0 <= i <= len(s)
 * ensure: return 1 iff c occurs in s[i:len(s)) */
int search(str s, int i, char c) {
    if (s[i] == '\0') return 0;
    if (s[i] == c) return 1;
    return search(s, i + 1, c);
}

/* require: 0 <= i <= j <= the array length
 * ensure: reverse a[i:j) in place, preserve other entries and return a */
arr(int) reverse(arr(int) a, int i, int j) {
    if (j - i <= 1) return a;
    int tmp = a[i];
    a[i] = a[j - 1];
    a[j - 1] = tmp;
    return reverse(a, i + 1, j - 1);
}
~~~

The swap places both endpoints in their final positions. Recursing only on the interior preserves them. For example, reversing $[1,4)$ in $(9,1,2,3,8)$ gives $(9,3,2,1,8)$.

**5. Three consecutive odd entries**

Check that three positions exist before reading any entry. If the first triple fails, advancing by exactly one preserves the overlapping candidate that begins at $i+1$. Testing the remainder against zero works for negative odd numbers too.

~~~c
/* require: 0 <= i <= size and a has size entries
 * ensure: return 1 iff a[i:size) contains three consecutive odd entries */
int threeodds(arr(int) a, int i, int size) {
    if (size - i < 3) return 0;
    if (a[i] % 2 != 0 && a[i + 1] % 2 != 0 && a[i + 2] % 2 != 0)
        return 1;
    return threeodds(a, i + 1, size);
}
~~~

For $(2,-3,5,7)$, the triple at index $0$ fails. The triple at $1$ succeeds. Starting at $2$ gives zero because only two entries remain.

**6. Fibonacci**

~~~c
/* require: n >= 0
 * ensure: return F(n), with F(0) = 0 and F(1) = 1 */
int fibonacci(int n) {
    if (n < 2) return n;
    int left = fibonacci(n - 1);
    int right = fibonacci(n - 2);
    return left + right;
}
~~~

Separate statements fix the order in which the debugger visits the children. For $n=4$, the left branch computes $F_3=F_2+F_1$, and the right branch computes $F_2$ again. The call count satisfies
$$
C_0=C_1=1,\qquad C_n=1+C_{n-1}+C_{n-2}=2F_{n+1}-1.
$$
Thus nine calls produce $F_4=3$, but only four frames are active at the deepest point. The two branches run one after the other.

**7. Towers of Hanoi**

Before moving disk $n$, place the $n-1$ smaller disks on the auxiliary peg. The destination is then free to receive the large disk. The second recursive call places the smaller tower on top of it.

~~~c
/* require: n >= 0, three distinct pegs, the n smallest disks on from
 * ensure: move them legally to the destination, print each move and return its count */
int hanoi_towers(int n, char from, char to, char via) {
    if (n == 0) return 0;
    int first = hanoi_towers(n - 1, from, via, to);
    printf("move disk %d from %c to %c\n", n, from, to);
    int second = hanoi_towers(n - 1, via, to, from);
    return first + 1 + second;
}
~~~

The two recursive moves preserve the order of the smaller disks by induction. The empty tower needs no moves. Thus $M_0=0$ and $M_n=2M_{n-1}+1$, giving $M_n=2^n-1$.

For <code>hanoi_towers(3, 'A', 'C', 'B')</code> the fourth line is printed by the original frame, after its first child has returned. The first and last three lines come from the two subproblems.

~~~text
move disk 1 from A to C
move disk 2 from A to B
move disk 1 from C to B
move disk 3 from A to C
move disk 1 from B to A
move disk 2 from B to C
move disk 1 from A to C
~~~
