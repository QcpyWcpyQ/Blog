---
title: "Week 10"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Reminder (Characteristic roots)**
  For $u_{n+2}=c_1u_{n+1}+c_2u_n$, substitution of $r^n$ gives the characteristic polynomial $r^2-c_1r-c_2$. Two distinct roots give two independent solutions. For a nonreal conjugate pair $\rho e^{\pm i\varphi}$ and real initial data we may use
  $$
  u_n=\rho^n\big(C\cos(n\varphi)+D\sin(n\varphi)\big).
  $$

---

- **Exercise 1 (Distinct complex roots)**
  Solve $u_{n+2}-6u_{n+1}+10u_n=0$ with $u_0=2$, $u_1=1$. Express the result as $R\rho^n\cos(n\varphi-\theta)$ with $R,\rho>0$.

  - **Solution 1.1**
    The roots are $3\pm i$, so $\rho=\sqrt{10}$ and $\varphi=\arctan(1/3)$. The initial data give $C=2$ and $3C+D=1$, hence $D=-5$. Now choose $R=\sqrt{29}$ and $\theta=-\arctan(5/2)$ so that $R\cos\theta=2$ and $R\sin\theta=-5$. Thus
    $$
    u_n=\sqrt{29}\,(\sqrt{10})^n\cos\big(n\arctan(1/3)+\arctan(5/2)\big).
    $$

---

- **Exercise 2 (Repeated root)**
  Let $\lambda\in\mathbb C\setminus\{0\}$ and $u_0=\alpha$, $u_1=\beta$. Suppose
  $$
  u_{n+2}-2\lambda u_{n+1}+\lambda^2u_n=0.
  $$
  (a) Prove that $u_n=(A+Bn)\lambda^n$.

  (b) Express $A,B$ in terms of the data.

  (c) Solve $u_{n+2}-6u_{n+1}+9u_n=0$ with $u_0=2$, $u_1=9$.

  - **Solution 2.1**
    Divide by $\lambda^{n+2}$ and set $v_n=u_n/\lambda^n$. Then $v_{n+2}-v_{n+1}=v_{n+1}-v_n$. All first differences are equal, so $v_n=A+Bn$.

  - **Solution 2.2**
    Evaluating at $0$ and $1$ gives $A=\alpha$ and $B=\beta/\lambda-\alpha$.

  - **Solution 2.3**
    With $\lambda=3$ we get $A=2$ and $B=1$. Thus $u_n=(2+n)3^n$.

---

- **Exercise 3**
  Find a closed formula for each recurrence.

  (a) $u_{n+2}=3u_{n+1}-2u_n$, with $u_0=3$, $u_1=5$.

  (b) $u_{n+2}=4u_{n+1}-4u_n$, with $u_0=1$, $u_1=0$.

  (c) $u_{n+2}=u_{n+1}-u_n$, with $u_0=1$, $u_1=2$.

  - **Solution 3.1**
    The roots are $1,2$. From $A+B=3$ and $A+2B=5$ obtain $u_n=1+2^{n+1}$.

  - **Solution 3.2**
    The double root is $2$. By Exercise 2, $u_n=(1-n)2^n$.

  - **Solution 3.3**
    The roots are $e^{\pm i\pi/3}$. We get $C=1$ and $1/2+D\sqrt3/2=2$, giving $u_n=\cos(n\pi/3)+\sqrt3\sin(n\pi/3)$.
