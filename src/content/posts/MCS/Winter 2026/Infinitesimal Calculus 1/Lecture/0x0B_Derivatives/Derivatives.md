---
title: "Derivatives"
published: 2026-12-08
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Motivation 1 (From average to instantaneous velocity)**
  Let $d(t)$ denote the position of a particle moving along a line. Between two distinct times $t_0$ and $t_1$ its average velocity is
  $$
  v_{\mathrm{avg}}=\frac{d(t_1)-d(t_0)}{t_1-t_0}.
  $$
  This is the slope of the **secant line** through $(t_0,d(t_0))$ and $(t_1,d(t_1))$. Its equation is
  $$
  \begin{aligned}
  y&=d(t_0)+v_{\mathrm{avg}}(t-t_0)\\
   &=\frac{d(t_1)-d(t_0)}{t_1-t_0}\,t
     +\frac{t_1d(t_0)-t_0d(t_1)}{t_1-t_0}.
  \end{aligned}
  $$
  Fix $t_0$ and let $t_1$ approach $t_0$. If the slopes have a finite limit, that limit is the instantaneous velocity at $t_0$.

- **Definition 1.1 (Derivative at a point)**
  Let $f\colon(a,b)\to\mathbb R$ and $x_0\in(a,b)$. The function $f$ is **differentiable at $x_0$** if the following limit exists as a real number. Its value is called the **derivative** of $f$ at $x_0$.
  $$
  f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}
         =\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h.
  $$
  The two forms agree by the substitution $h=x-x_0$. The quotient is defined for $h\ne0$, and the limit describes what happens as $h$ approaches zero from either side.

- **Definition 1.2 (First and second derivatives)**
  If $f$ is differentiable at every point of $(a,b)$, its derivative is itself a function
  $$
  f'\colon(a,b)\to\mathbb R,\qquad
  f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h.
  $$
  Wherever $f'$ is differentiable, the **second derivative** of $f$ is $f''(x)=(f')'(x)$.

- **Observation 1.3 (Tangent line)**
  The secant through $(x_0,f(x_0))$ and $(x_0+h,f(x_0+h))$ has slope $[f(x_0+h)-f(x_0)]/h$. Its limiting slope is $f'(x_0)$. The **tangent line** at the fixed point therefore has equation
  $$
  y=f(x_0)+f'(x_0)(x-x_0).
  $$

  ![The tangent and the secant share a fixed point P. Moving the second point Q towards P makes the secant slope approach the tangent slope.](./secant-tangent.svg)

---

- **Example 2 (Derivatives from the definition)**
  1. For the affine function $f(x)=ax+b$, every secant has slope $a$.
     $$
     f'(x)=\lim_{h\to0}\frac{a(x+h)+b-(ax+b)}h=a.
     $$
  2. For $f(x)=x^2$, factor the difference of two squares.
     $$
     f'(x_0)=\lim_{x\to x_0}\frac{(x-x_0)(x+x_0)}{x-x_0}
     =2x_0.
     $$
     Thus $f'(x)=2x$ and $f''(x)=2$.
  3. For $f(x)=1/x$ and $x\ne0$, take $0<|h|<|x|/2$ so that $x+h\ne0$. Then
     $$
     f'(x)=\lim_{h\to0}\frac{\frac1{x+h}-\frac1x}{h}
     =\lim_{h\to0}\frac{-h}{h(x+h)x}=-\frac1{x^2}.
     $$

- **Proposition 2.1 (Derivative of the exponential function)**
  For every real $x$, $\exp'(x)=\exp(x)$.

  - **Proof 2.1.1**
    By the addition formula, the difference quotient is
    $$
    \frac{e^{x+h}-e^x}{h}=e^x\frac{e^h-1}{h}.
    $$
    For $h\ne0$, separate the constant and linear terms of the exponential series and set $k=n-2$.
    $$
    \begin{aligned}
    \frac{e^h-1}{h}
      &=\sum_{n=1}^\infty\frac{h^{n-1}}{n!}
       =1+h\sum_{n=2}^\infty\frac{h^{n-2}}{n!}\\
      &=1+h\,g(h),\qquad g(h)=\sum_{k=0}^\infty\frac{h^k}{(k+2)!}.
    \end{aligned}
    $$
    If $|h|<1$, then
    $$
    |g(h)|\leqslant\sum_{k=0}^\infty\frac{1}{(k+2)!}
    \leqslant\sum_{k=0}^\infty\frac1{k!}=e<3.
    $$
    Consequently $|h\,g(h)|\leqslant3|h|\to0$. The remaining factor $(e^h-1)/h$ tends to $1$, which gives $\exp'(x)=e^x$.

---

- **Definition 3 (Sine and cosine)**
  On the unit circle $u^2+v^2=1$, start at $A=(1,0)$ and travel a signed arc length $x$, counterclockwise for $x>0$ and clockwise for $x<0$. The endpoint is $P=(\cos x,\sin x)$. In particular, angles are measured in radians and
  $$
  \sin^2x+\cos^2x=1,\qquad
  \sin(-x)=-\sin x,\qquad \cos(-x)=\cos x.
  $$

- **Lemma 3.1 (Two limits at zero)**
  $$
  \lim_{h\to0}\frac{\sin h}{h}=1,\qquad
  \lim_{h\to0}\frac{\cos h-1}{h}=0.
  $$

  - **Proof 3.1.1**
    For $0<h<\pi/2$, let $O$ be the origin and $P=(\cos h,\sin h)$. The ray $OP$ meets the tangent line at $A$ at $B=(1,\tan h)$. The triangle $OAP$ lies inside the sector $OAP$, which lies inside the triangle $OAB$.

    ![The area of the unit circle sector with angle h lies between those of the inscribed triangle OAP and the outer triangle OAB.](./sine-sector.svg)

    Comparing their areas gives
    $$
    \tfrac12\sin h<\tfrac12 h<\tfrac12\tan h
    \quad\Longrightarrow\quad
    \cos h<\frac{\sin h}{h}<1.
    $$
    The bound also holds for $-\pi/2<h<0$ by symmetry. Since $|\sin h|\leqslant |h|$ and $\cos h$ is positive near zero, $\cos h=\sqrt{1-\sin^2h}\to1$. The squeeze theorem proves the first limit. For the second, use
    $$
    \frac{\cos h-1}{h}
    =-\frac{\sin h}{h}\frac{\sin h}{1+\cos h}\longrightarrow0.
    $$
    In particular, $\sin'(0)=1$ and $\cos'(0)=0$.

- **Proposition 3.2 (Derivatives of sine and cosine)**
  For every $x\in\mathbb R$, $\sin'(x)=\cos x$ and $\cos'(x)=-\sin x$.

  - **Proof 3.2.1**
    Use the addition formulas
    $$
    \begin{aligned}
    \sin(x+h)&=\sin x\cos h+\cos x\sin h,\\
    \cos(x+h)&=\cos x\cos h-\sin x\sin h.
    \end{aligned}
    $$
    Subtract the value at $x$, divide by $h$, and apply Lemma 3.1 to each term.
    $$
    \begin{aligned}
    \frac{\sin(x+h)-\sin x}{h}
     &=\sin x\,\frac{\cos h-1}{h}+\cos x\,\frac{\sin h}{h}
       \longrightarrow\cos x,\\
    \frac{\cos(x+h)-\cos x}{h}
     &=\cos x\,\frac{\cos h-1}{h}-\sin x\,\frac{\sin h}{h}
       \longrightarrow-\sin x.
    \end{aligned}
    $$

---

- **Proposition 4 (Differentiability implies continuity)**
  If $f\colon(a,b)\to\mathbb R$ is differentiable at $x_0$, then $f$ is continuous at $x_0$.

  - **Proof 4.1**
    For $x\ne x_0$, write the increment as a product.
    $$
    f(x)-f(x_0)=(x-x_0)\frac{f(x)-f(x_0)}{x-x_0}.
    $$
    The two factors tend to $0$ and $f'(x_0)$, respectively. Hence $f(x)-f(x_0)\to0$, as required.

- **Counterexample 4.2**
  The converse fails. The function $f(x)=|x|$ is continuous at $0$, but
  $$
  \frac{f(h)-f(0)}{h}=\frac{|h|}{h}
  =\begin{cases}-1,&h<0,\\1,&h>0.\end{cases}
  $$
  The one-sided limits differ, so $f'(0)$ does not exist.

---

- **Theorem 5 (Algebra of derivatives)**
  Let $f,g\colon(a,b)\to\mathbb R$ be differentiable at $x_0$ and let $c\in\mathbb R$. Then $cf+g$ and $fg$ are differentiable at $x_0$, with
  $$
  \begin{aligned}
  (cf+g)'(x_0)&=cf'(x_0)+g'(x_0),\\
  (fg)'(x_0)&=f'(x_0)g(x_0)+f(x_0)g'(x_0).
  \end{aligned}
  $$
  If $g(x_0)\ne0$, the reciprocal and quotient are also differentiable there, with
  $$
  \begin{aligned}
  \left(\frac1g\right)'(x_0)&=-\frac{g'(x_0)}{g(x_0)^2},\\
  \left(\frac fg\right)'(x_0)
  &=\frac{f'(x_0)g(x_0)-f(x_0)g'(x_0)}{g(x_0)^2}.
  \end{aligned}
  $$

  - **Proof 5.1**
    1. **Linearity.** The difference quotient of $cf+g$ is $c$ times the difference quotient of $f$ plus that of $g$. Take the limit term by term.

    2. **Product rule.** Add and subtract $f(x)g(x_0)$ in the numerator.
       $$
       \begin{aligned}
       &\frac{f(x)g(x)-f(x_0)g(x_0)}{x-x_0}\\
       &\qquad=f(x)\frac{g(x)-g(x_0)}{x-x_0}
       +g(x_0)\frac{f(x)-f(x_0)}{x-x_0}.
       \end{aligned}
       $$
       By Proposition 4, $f(x)\to f(x_0)$. The limit is $f(x_0)g'(x_0)+g(x_0)f'(x_0)$.

    3. **Reciprocal and quotient rules.** Continuity of $g$ gives an interval around $x_0$ on which $|g(x)-g(x_0)|<|g(x_0)|/2$, so $g(x)\ne0$ there. For $x\ne x_0$ in this interval,
       $$
       \frac{1/g(x)-1/g(x_0)}{x-x_0}
       =-\frac1{g(x)g(x_0)}\frac{g(x)-g(x_0)}{x-x_0}
       \longrightarrow-\frac{g'(x_0)}{g(x_0)^2}.
       $$
       Apply the product rule to $f\cdot(1/g)$ and put both terms over the common denominator $g(x_0)^2$.

- **Example 5.2 (Integer powers)**
  Writing $x^3=x\cdot x^2$ gives $(x^3)'=x^2+x(2x)=3x^2$. More generally, $(x^n)'=nx^{n-1}$ for every positive integer $n$. The case $n=1$ follows from Example 2. If the formula holds for $n$, then
  $$
  (x^{n+1})'=(x\cdot x^n)'=x^n+x(nx^{n-1})=(n+1)x^n.
  $$

- **Example 5.3**
  For $f(x)=e^x\sin x$, the product rule gives
  $$
  f'(x)=e^x\sin x+e^x\cos x=e^x(\sin x+\cos x).
  $$

---

- **Theorem 6 (Chain rule)**
  Let $f\colon(a,b)\to(c,d)$ be differentiable at $x_0$, and let $g\colon(c,d)\to\mathbb R$ be differentiable at $y_0=f(x_0)$. Then $g\circ f$ is differentiable at $x_0$ and
  $$
  (g\circ f)'(x_0)=g'(f(x_0))f'(x_0).
  $$

  - **Proof 6.1**
    Extend the difference quotient of $g$ to its missing point by setting
    $$
    Q(y)=
    \begin{cases}
    \dfrac{g(y)-g(y_0)}{y-y_0},&y\ne y_0,\\[5pt]
    g'(y_0),&y=y_0.
    \end{cases}
    $$
    By differentiability of $g$, $Q$ is continuous at $y_0$. The identity $g(y)-g(y_0)=Q(y)(y-y_0)$ holds even when $y=y_0$. Thus for $x\ne x_0$,
    $$
    \frac{g(f(x))-g(f(x_0))}{x-x_0}
    =Q(f(x))\frac{f(x)-f(x_0)}{x-x_0}.
    $$
    By Proposition 4, $f(x)\to y_0$, so the first factor tends to $g'(y_0)$ and the second to $f'(x_0)$. This argument also covers points $x\ne x_0$ for which $f(x)=f(x_0)$.

- **Theorem 6.2 (Derivative of the inverse function)**
  Let $f\colon(a,b)\to(c,d)$ be a bijection, put $y_0=f(x_0)$ and suppose $g=f^{-1}$ is continuous at $y_0$. If $f$ is differentiable at $x_0$ and $f'(x_0)\ne0$, then $g$ is differentiable at $y_0$ and
  $$
  (f^{-1})'(y_0)=\frac1{f'(x_0)}
  =\frac1{f'(f^{-1}(y_0))}.
  $$

  - **Proof 6.2.1**
    Let $y\ne y_0$ and set $x=g(y)$. Then $x\ne x_0$ and $x\to x_0$ as $y\to y_0$ by continuity of $g$. Hence
    $$
    \frac{g(y)-g(y_0)}{y-y_0}
    =\frac{x-x_0}{f(x)-f(x_0)}
    =\left(\frac{f(x)-f(x_0)}{x-x_0}\right)^{-1}
    \longrightarrow\frac1{f'(x_0)}.
    $$
    The nonzero derivative ensures that the reciprocal has a finite limit.

- **Remark 6.3**
  If $f$ is continuous and bijective on the whole interval, continuity of $g$ at $y_0$ follows by restricting $f$ to a closed subinterval $[u,v]$ with $u<x_0<v$. By strict monotonicity, $y_0$ lies strictly between $f(u)$ and $f(v)$. On that range the inverse agrees with the continuous inverse of the restriction.

- **Example 6.4 (Derivative of the square root)**
  Take $f\colon(0,\infty)\to(0,\infty)$ given by $f(x)=x^2$. Its inverse $g(y)=\sqrt y$ is continuous and $f'(x)=2x\ne0$ on this interval. For $y>0$ we obtain
  $$
  g'(y)=\frac1{f'(g(y))}=\frac1{2\sqrt y}.
  $$
  At zero the right difference quotient is $\sqrt h/h=1/\sqrt h$ for $h>0$. It tends to $+\infty$, so there is no finite right derivative there.
