---
title: "Week 8"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Determine the domain and continuity set of each function. At exceptional points, decide whether changing or adding one value restores continuity.

  (a) $\displaystyle\frac{x^3-1}{x-1}$.

  (b) $\displaystyle\frac{\sin x}{x}$.

  (c) $\displaystyle\frac{x}{x^2+x-2}$.

  (d) $2x$ for $x\le1$ and $x^2+3$ for $x>1$.

  (e) $x^2\cos(1/x)$.

  (f) $\lfloor x\rfloor$.

  (g) $1$ on $\mathbb Q$ and $0$ elsewhere.

  (h) $1/q$ at $x=p/q$ in lowest terms with $q>0$, and $0$ at irrational $x$.

  - **Solution 1.1**
    The function is continuous on its domain $\mathbb R\setminus\{1\}$. Cancelling $x-1$ gives $x^2+x+1$, so the missing value is $3$.

  - **Solution 1.2**
    The function is continuous on $\mathbb R\setminus\{0\}$. The standard sine limit gives the continuous extension $f(0)=1$.

  - **Solution 1.3**
    Factoring yields $(x+2)(x-1)$ in the denominator. The function is continuous on $\mathbb R\setminus\{-2,1\}$. Neither factor cancels, so neither pole is removable.

  - **Solution 1.4**
    The domain is $\mathbb R$. The limits from the left and right at $1$ are $2$ and $4$. This is the only discontinuity, and the jump persists under any redefinition there.

  - **Solution 1.5**
    The function is continuous on $\mathbb R\setminus\{0\}$. The bound $|x^2\cos(1/x)|\le x^2$ gives the missing value $0$.

  - **Solution 1.6**
    The floor is defined everywhere and locally constant outside $\mathbb Z$. At each integer $k$ the limits are $k-1$ and $k$, giving a nonremovable jump.

  - **Solution 1.7**
    Both the rationals and irrationals meet every open interval. Thus both output values occur arbitrarily close to every real point, ruling out continuity or repair at any point.

  - **Solution 1.8**
    This function is defined on $\mathbb R$. Fix $a$ and $\varepsilon>0$. Choose $N$ with $1/N<\varepsilon$. Only finitely many fractions in $[a-1,a+1]$ have reduced denominator at most $N$. Exclude all of them except possibly $a$ by shrinking the neighborhood. Then $0<|x-a|<\delta$ implies $|f(x)|<\varepsilon$. The limit is always zero, so continuity holds exactly at irrational points. Each rational discontinuity is removable by setting that particular value to zero.

---

- **Problem 2**
  Suppose $|f(x)|\le|g(x)|$ on $\mathbb R$, $g$ is continuous at $0$, and $g(0)=0$. Prove $f$ is continuous there.

  - **Solution 2.1**
    The inequality first gives $f(0)=0$. Now $|f(x)-f(0)|\le|g(x)-g(0)|\to0$, proving continuity.

---

- **Problem 3**
  Choose real $a,b$ so that the following function is continuous on $\mathbb R$.
  $$
  f(x)=\begin{cases}
  (2x+a)/(x+1)&x<-2,\\
  bx^2&-2\le x\le3,\\
  \sin(3x-9)/(x-3)&x>3.
  \end{cases}
  $$

  - **Solution 3.1**
    At $3$ the right limit is $3\lim_{u\to0}\sin(u)/u=3$, requiring $9b=3$. At $-2$ the left limit is $4-a$, requiring $4-a=4b$. Thus $b=1/3$ and $a=8/3$. The apparent pole at $-1$ lies outside the first branch.

---

- **Problem 4**
  Decide whether each statement is true.

  (a) Continuity of $|f|$ at $x_0$ implies continuity of $f$ there.

  (b) Continuous nowhere-zero functions on $\mathbb R$ satisfying $f^2=g^2$ must satisfy $f=g$ everywhere or $f=-g$ everywhere.

  (c) A function discontinuous at zero can have $f+1/f$ continuous there.

  - **Solution 4.1**
    False. Let $f=-1$ for $x<0$ and $f=1$ otherwise. Then $|f|=1$ but $f$ jumps at zero.

  - **Solution 4.2**
    True. The continuous ratio $f/g$ takes values in $\{-1,1\}$. If it took both values the intermediate value theorem would give a zero.

  - **Solution 4.3**
    True. Set $f=2$ for $x<0$ and $f=1/2$ otherwise. Then $f+1/f=5/2$ everywhere.

---

- **Problem 5**
  Show that each equation has a real solution.

  (a) $x^3+x-1=0$.

  (b) $\cos x=x$.

  (c) $x^5=3x-1$.

  - **Solution 5.1**
    The polynomial $x^3+x-1$ takes values $-1$ and $1$ at $0,1$, so continuity gives a zero between them.

  - **Solution 5.2**
    The function $\cos x-x$ is positive at $0$ and negative at $\pi/2$. It is continuous, so it vanishes inside this interval.

  - **Solution 5.3**
    The continuous polynomial $x^5-3x+1$ takes the values $1$ and $-1$ at $0$ and $1$, giving a zero in $(0,1)$.

---

- **Problem 6**
  Let $f$ be continuous on $[0,2]$ with $f(0)=f(2)$. Prove $f(c)=f(c+1)$ for some $c\in[0,1]$.

  - **Solution 6.1**
    Set $h(x)=f(x)-f(x+1)$ on $[0,1]$. We have $h(1)=-h(0)$. Either both endpoints are zeros or continuity gives an interior zero.

---

- **Problem 7**
  Suppose $f,g$ are continuous on $[a,b]$, $f(a)<g(a)$ and $f(b)>g(b)$. Show that their graphs meet at some $c\in(a,b)$.

  - **Solution 7.1**
    The continuous difference $f-g$ changes sign from negative to positive, so it vanishes at an interior point.
