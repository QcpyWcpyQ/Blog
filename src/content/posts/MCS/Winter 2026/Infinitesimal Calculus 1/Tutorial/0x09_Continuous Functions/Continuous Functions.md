---
title: "Continuous Functions"
published: 2026-11-30
description: "The squeeze theorem, the unit-circle proof of the fundamental sine limit, and three trigonometric limits"
tags: [MCS]
category: MCS
draft: false
image: ""
---

## The squeeze theorem and trigonometric limits

- **Proposition (Squeeze theorem)**
  Let $f,g,h:A\to\mathbb R$ and let $a$ be a limit point of $A$. Suppose there is some $\delta_0>0$ such that for every $x\in A$ with $0<|x-a|<\delta_0$,
  $$
  g(x)\leqslant f(x)\leqslant h(x).
  $$
  If $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L$, then $\lim_{x\to a}f(x)$ exists and equals $L$.

---

- **Exercise 1**
  (a) Let $x\in(0,\pi/2)$. Prove that $x<\tan x$.

  (b) Prove that $\displaystyle\lim_{x\to0^+}\frac{\sin x}{x}=1$.

  (c) Conclude that $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$.

  - **Solution 1.1 (Part a)**
    Measure $x$ in radians. On the unit circle with centre $O$, let $A=(1,0)$ and $P=(\cos x,\sin x)$. Extend the ray $OP$ to meet the tangent at $A$ at $T=(1,\tan x)$.

    ![The inscribed triangle OAP, sector OAP, and tangent triangle OAT on the unit circle](./unit-circle-areas.svg)

    The sector $OAP$ has area $x/2$. It lies inside triangle $OAT$, which has base $1$ and height $\tan x$. In coordinates $(z,y)$, the triangle satisfies $0\leqslant z\leqslant1$ and $0\leqslant y\leqslant z\tan x$. The sector additionally satisfies $z^2+y^2\leqslant1$. The region between the arc and the tangent has positive area, so
    $$
    \frac x2<\frac{\tan x}{2}.
    $$
    Hence $x<\tan x$.

  - **Solution 1.2 (Part b)**
    Triangle $OAP$ lies inside the sector and has area $\sin x/2$. Comparing all three areas gives $0<\sin x<x<\tan x$. Taking reciprocals reverses these inequalities:
    $$
    \frac1{\sin x}>\frac1x>\frac{\cos x}{\sin x}.
    $$
    Multiply by $\sin x>0$ to obtain $\cos x<\sin x/x<1$. Both bounds tend to $1$ as $x\to0^+$, so the squeeze theorem gives the right-hand limit $1$.

  - **Solution 1.3 (Part c)**
    For $x\ne0$, $\sin(-x)/(-x)=\sin x/x$, so the quotient is even. Setting $z=-x$ in the left-hand limit gives
    $$
    \lim_{x\to0^-}\frac{\sin x}{x}
    =\lim_{z\to0^+}\frac{\sin z}{z}=1.
    $$
    Both one-sided limits equal $1$, hence the two-sided limit is $1$.

---

- **Proposition (Limit of a composition)**
  Suppose $\lim_{u\to a}f(u)=L$ and $\lim_{x\to b}g(x)=a$. If $g(x)$ belongs to the domain of $f$ and $g(x)\ne a$ for all $x$ sufficiently close to $b$ with $x\ne b$, then
  $$
  \lim_{x\to b}f(g(x))=L.
  $$
  In particular, if $g(x)\to0$ as $x\to a$, then on the domain where $g(x)\ne0$,
  $$
  \lim_{x\to a}\frac{\sin(g(x))}{g(x)}=1,
  $$
  provided $a$ is a limit point of that domain.

---

- **Exercise 2**
  Compute the following limits.

  (a) $\displaystyle\lim_{x\to0}\frac{\sin(3x)}x$.

  (b) $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x}$.

  (c) $\displaystyle\lim_{x\to5}\frac{\sin(x^2-25)}{\sin(20-4x)}$.

  - **Solution 2.1 (Part a)**
    Since $3x\to0$,
    $$
    \lim_{x\to0}\frac{\sin(3x)}x
    =3\lim_{x\to0}\frac{\sin(3x)}{3x}=3.
    $$

  - **Solution 2.2 (Part b)**
    Multiplying by the conjugate and using $1-\cos^2x=\sin^2x$ gives
    $$
    \frac{1-\cos x}{x}
    =\frac{\sin^2x}{x(1+\cos x)}
    =\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}.
    $$
    The first factor tends to $1$ and the second tends to $0/2=0$. The limit is $0$.

  - **Solution 2.3 (Part c)**
    Both $x^2-25$ and $20-4x$ tend to zero as $x\to5$. For $x$ sufficiently close to $5$ with $x\ne5$, write
    $$
    \frac{\sin(x^2-25)}{\sin(20-4x)}
    =\frac{\sin(x^2-25)}{x^2-25}
    \cdot\frac{(x-5)(x+5)}{-4(x-5)}
    \cdot\frac{20-4x}{\sin(20-4x)}.
    $$
    The outer factors tend to $1$. The middle factor tends to $-(5+5)/4=-5/2$, the required limit.
