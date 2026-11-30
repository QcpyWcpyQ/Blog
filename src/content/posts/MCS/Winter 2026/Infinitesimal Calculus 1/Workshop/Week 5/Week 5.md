---
title: "Week 5"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Decide whether each series converges. Justify each answer.

  (a) $\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{n^2-2n}$.

  (b) $\displaystyle\sum_{n=1}^{\infty}\frac1{n^2+2n}$.

  (c) $\displaystyle\sum_{n=1}^{\infty}\frac{\sin(n+3)}{n^2}$.

  (d) $\displaystyle\sum_{n=1}^{\infty}\frac{n}{n^4-2}$.

  (e) $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{\sqrt n}$.

  (f) $\displaystyle\sum_{n=1}^{\infty}\frac{n-1}{\sqrt{n^6+1}}$.

  (g) $\displaystyle\sum_{n=1}^{\infty}\frac1{n!}$.

  (h) $\displaystyle\sum_{n=1}^{\infty}n^ne^{-n}$.

  (i) $\displaystyle\sum_{n=0}^{\infty}(-1)^n\bigl(\sqrt{n^2+1}-n\bigr)$.

  (j) $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^nn}{n+1}$.

  (k) $\displaystyle\sum_{n=1}^{\infty}\frac1{(2n-1)(2n+1)}$.

  (l) $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{n^4}$.

  (m) $\displaystyle\sum_{n=1}^{\infty}\pi^{n/2}\cos(n\pi)$.

  (n) $\displaystyle\sum_{n=1}^{\infty}\frac{\sin n}{n^2}$.

  (o) $\displaystyle\sum_{n=1}^{\infty}\frac{n!}{n^2e^n}$.

  (p) $\displaystyle\sum_{n=1}^{\infty}\frac{16+(-2)^n}{n2^n}$.

  (q) $\displaystyle\sum_{n=1}^{\infty}\left(1-\frac1n\right)^{n^2}$.

  - **Solution 1.1**
    The term at $n=2$ is undefined in the printed sum. Even the tail from $n=3$ diverges, since $n^2/(n^2-2n)=n/(n-2)\to1$.

  - **Solution 1.2**
    The positive terms are bounded above by $1/n^2$, so the series converges.

  - **Solution 1.3**
    Since $|\sin(n+3)|\leqslant1$, comparison with $\sum 1/n^2$ gives absolute convergence.

  - **Solution 1.4**
    For $n\geqslant2$, $n^4-2\geqslant n^4/2$, so the tail is bounded by $\sum 2/n^3$. The series converges absolutely.

  - **Solution 1.5**
    The magnitudes $1/\sqrt n$ decrease to zero. The alternating series test gives convergence, and the $p$-series with $p=1/2$ diverges. The convergence is conditional.

  - **Solution 1.6**
    For $n\geqslant1$, $0\leqslant(n-1)/\sqrt{n^6+1}\leqslant n/n^3=1/n^2$. The series converges.

  - **Solution 1.7**
    The ratio of successive terms is $1/(n+1)\to0$, so the series converges.

  - **Solution 1.8**
    Its terms $(n/e)^n$ grow without bound. The series diverges by the term test.

  - **Solution 1.9**
    Rationalizing gives $\sqrt{n^2+1}-n=1/(\sqrt{n^2+1}+n)$, which decreases to zero. The series converges by the alternating series test. Since $n/(\sqrt{n^2+1}+n)\to1/2$, its absolute series diverges by limit comparison with the harmonic series.

  - **Solution 1.10**
    The absolute value of the summand tends to $1$, so the summand does not tend to zero. The series diverges.

  - **Solution 1.11**
    The partial sums telescope:
    $$
    \sum_{n=1}^N\frac1{(2n-1)(2n+1)}=\frac12\sum_{n=1}^N\left(\frac1{2n-1}-\frac1{2n+1}\right)=\frac12\left(1-\frac1{2N+1}\right)\to\frac12.
    $$

  - **Solution 1.12**
    The absolute series is $\sum 1/n^4$, which converges.

  - **Solution 1.13**
    Since $\cos(n\pi)=(-1)^n$, the summand has magnitude $(\sqrt\pi)^n$, which grows. The series diverges.

  - **Solution 1.14**
    The summands are bounded in magnitude by $1/n^2$, giving absolute convergence.

  - **Solution 1.15**
    Writing the positive summand as $u_n$, we get $u_{n+1}/u_n=n^2/[e(n+1)]\to+\infty$. The terms eventually grow by a factor of at least $2$ and cannot tend to zero. The series diverges.

  - **Solution 1.16**
    The summand is $16/(n2^n)+(-1)^n/n$. The first series converges by geometric comparison and the second by the alternating series test. The convergence is conditional because $n$ times the absolute value tends to $1$.

  - **Solution 1.17**
    For $n\geqslant2$, the $n$th root of the term is $(1-1/n)^n\to e^{-1}<1$. The root test gives convergence.

---

- **Problem 2**
  Prove Leibniz’s alternating series test. Let $(a_n)$ be decreasing, with $a_n\geqslant0$ and $a_n\to0$. Show that $\sum_{n=1}^\infty(-1)^{n+1}a_n$ converges.

  (a) Set $b_N=\sum_{n=1}^{2N}(-1)^{n+1}a_n$. Prove that $(b_N)$ is increasing and bounded above by $a_1$.

  (b) Set $c_N=\sum_{n=1}^{2N-1}(-1)^{n+1}a_n$. Prove that $(c_N)$ is decreasing and bounded below by $a_1-a_2$.

  (c) Prove that $\lim b_N=\lim c_N$.

  (d) Conclude that the series converges.

  - **Solution 2.1**
    We have $b_{N+1}-b_N=a_{2N+1}-a_{2N+2}\geqslant0$. Also,
    $$
    b_N=a_1-\sum_{k=1}^{N-1}(a_{2k}-a_{2k+1})-a_{2N}\leqslant a_1.
    $$

  - **Solution 2.2**
    We have $c_{N+1}-c_N=-a_{2N}+a_{2N+1}\leqslant0$. Since $c_N=b_N+a_{2N}\geqslant b_N\geqslant b_1=a_1-a_2$, the claimed lower bound holds.

  - **Solution 2.3**
    Both monotone sequences are bounded and therefore converge. Their difference $c_N-b_N=a_{2N}$ tends to zero, so their limits are equal.

  - **Solution 2.4**
    The even partial sums are $b_N$ and the odd partial sums are $c_N$. They have the same limit, so the full sequence of partial sums converges.

---

- **Problem 3**
  Let $(a_n)$ be a decreasing sequence of nonnegative terms with $a_n\to0$. For each $n\geqslant1$, put $b_n=(a_1+\cdots+a_n)/n$. Show that $\sum_{n=1}^{\infty}(-1)^n b_n$ converges.

  - **Solution 3.1**
    Each $b_n$ is nonnegative and $a_{n+1}\leqslant b_n$. Hence $b_{n+1}=(nb_n+a_{n+1})/(n+1)\leqslant b_n$. Given $\varepsilon>0$, choose $K$ so that $a_k<\varepsilon/2$ for $k>K$. For $n>K$,
    $$
    0\leqslant b_n\leqslant\frac{a_1+\cdots+a_K}{n}+\frac{\varepsilon}{2}.
    $$
    The first term is less than $\varepsilon/2$ for all sufficiently large $n$, so $b_n\to0$. The alternating series test now applies.

---

- **Problem 4**
  Let $a_n=b_n=1/n!$. Compute the Cauchy product $\sum c_n$ and show that $\sum_{n=0}^{\infty}c_n=e^2$.

  - **Solution 4.1**
    By the binomial theorem,
    $$
    c_n=\sum_{k=0}^n\frac1{k!(n-k)!}=\frac1{n!}\sum_{k=0}^n\binom nk=\frac{2^n}{n!}.
    $$
    The exponential series gives $\sum_{n=0}^\infty 2^n/n!=e^2$.
