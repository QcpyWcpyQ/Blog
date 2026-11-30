---
title: "Algorithmic Problem Solving"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

Source: *Algorithmic Problem Solving*, Introduction to Computer Science, Valentin Cassano and Santiago Figueira, GTIIT, and the accompanying Gauss–Jordan example.

## Goals

Understand the problem, design a solution, analyze it, and refine it. Identify the input, required output, and conditions that a solution must satisfy. Decide which details matter and how to represent the data. List the subtasks, draw their dependencies, and give each helper a name, precondition, and postcondition. Implement the simplest helpers first, then combine them. An implicit call to a helper creates an obligation to specify and implement it.

## Three consecutive odds

Does an array of natural numbers contain three consecutive odd entries? Keep the length of the odd suffix of the prefix already examined. An even entry resets that length.

~~~text
fun threeodds(a: array[nat]) → found: bool
  require: true
  i := 0
  count := 0
  found := false
  while i < len(a) and not found do
    if a[i] mod 2 = 0 then count := 0
    else count := count + 1
    endif
    found := (count = 3)
    i := i + 1
  endwhile
  ensure: found iff a contains three successive odd entries
~~~

At each loop test, count is the length of the odd suffix of the first $i$ entries, and found records whether that prefix contains the required run. The loop exits as soon as the third odd entry is counted.

## Majority element

Determine whether a value occurs more than half as many times as there are entries. The main function depends on a helper that counts occurrences in the *whole* array.

~~~text
fun count(a: array[nat], value: nat) → total: nat
  require: true
  total := 0
  for every x in a do
    if x = value then total := total + 1 endif
  endfor
  ensure: total is the number of occurrences of value in a

fun majority(a: array[nat]) → found: bool
  require: true
  found := false
  i := 0
  while i < len(a) and not found do
    found := count(a, a[i]) > len(a) div 2
    i := i + 1
  endwhile
  ensure: found iff some value occurs more than len(a)/2 times
~~~

The accumulator in count gives the number of matches in the processed prefix. In majority, after $i$ tests, found is true exactly when one of the first $i$ candidates occurs often enough. An empty array returns false, as does an array split equally between two values.

## Return to home

A robot starts at the origin and follows a string of moves. Decide whether its final position is the origin. The two coordinates store all the information needed. The slides take the downward direction as positive on the second axis.

~~~text
fun ret2home(moves: str) → result: bool
  require: every move is one of 'l', 'r', 'u', 'd'
  pos := [0, 0]
  for every move in moves do
    if move = 'l' then pos[0] := pos[0] - 1
    elif move = 'r' then pos[0] := pos[0] + 1
    elif move = 'u' then pos[1] := pos[1] - 1
    else pos[1] := pos[1] + 1
    endif
  endfor
  result := (pos = [0, 0])
  ensure: result iff the robot returns home
~~~

After each move, pos is the position reached by following exactly the processed prefix.

## Gauss–Jordan elimination

Given an augmented matrix $[A\mid b]$, use elementary row operations to preserve the solution set while producing reduced row echelon form. All zero rows go last. The first nonzero entry in each remaining row is a pivot equal to $1$. Each pivot is the only nonzero entry in its column, and successive pivots move strictly to the right.

A matrix has two dimensions. The elimination loop visits pivot columns, a second loop visits target rows, and each row operation processes the entries across that row. The main function depends on four helpers. Matrix updates below are in place.

~~~text
fun pivot(A, r, k) → p: int
  require: r and k are valid row and column indices
  for i in [r:rows(A)) do
    if A[i][k] ≠ 0 then return i endif
  endfor
  return -1
  ensure: p names a nonzero entry in column k at or below r,
          or p = -1 if all these entries are zero

proc swap(A, i, j)
  require: i and j are valid row indices
  for k in [0:cols(A)) do
    (A[i][k], A[j][k]) := (A[j][k], A[i][k])
  endfor
  ensure: rows i and j have exchanged places

proc scale(A, i, s)
  require: i is a valid row index and s ≠ 0
  for k in [0:cols(A)) do A[i][k] := s × A[i][k] endfor
  ensure: row i is multiplied by s

proc subtract(A, i, j, factor)
  require: i and j are different valid row indices
  for k in [0:cols(A)) do
    A[i][k] := A[i][k] − factor × A[j][k]
  endfor
  ensure: row i becomes its old value minus factor times row j
~~~

Each operation leaves all rows outside its specification in place. The factor passed to subtract is the value at the target position before updating the row.

~~~text
fun gaussjordan(A: matrix) → matrix
  require: A is a rational n × (n+1) augmented matrix
  r := 0
  k := 0
  while r < rows(A) and k < cols(A) do
    p := pivot(A, r, k)
    if p ≠ -1 then
      swap(A, r, p)
      scale(A, r, 1/A[r][k])
      for j in [0:rows(A)) do
        if j ≠ r then subtract(A, j, r, A[j][k]) endif
      endfor
      r := r + 1
    endif
    k := k + 1
  endwhile
  return A
  ensure: A is row-equivalent to the input and in reduced row echelon form
~~~

A row $[0,\ldots,0\mid1]$ gives the contradiction $0=1$. Otherwise, nonpivot variable columns represent free variables. If all variable columns have pivots, the right-hand column gives the unique solution.

### Worked example

Solve $2y+z=7$, $x+y+z=6$, and $x+2z=7$. Number the rows from zero. Every row operation applies to the right-hand side as well.

| Step | Row operation | Updated row, including the right-hand side |
| --- | --- | --- |
| Start | Write the augmented matrix | $R_0=(0,2,1,7)$, $R_1=(1,1,1,6)$, $R_2=(1,0,2,7)$ |
| First pivot | The top left entry is zero. Swap $R_0$ and $R_1$. | $R_0=(1,1,1,6)$, $R_1=(0,2,1,7)$ |
| Clear column 0 | $R_2\gets R_2-R_0$ | $(0,-1,1,1)$ |
| Normalize the second pivot | $R_1\gets R_1/2$ | $(0,1,1/2,7/2)$ |
| Clear above the pivot | $R_0\gets R_0-R_1$ | $(1,0,1/2,5/2)$ |
| Clear below the pivot | $R_2\gets R_2+R_1$ | $(0,0,3/2,9/2)$ |
| Normalize the third pivot | $R_2\gets(2/3)R_2$ | $(0,0,1,3)$ |
| Clear column 2 in row 0 | $R_0\gets R_0-R_2/2$ | $(1,0,0,1)$ |
| Clear column 2 in row 1 | $R_1\gets R_1-R_2/2$ | $(0,1,0,2)$ |

The coefficient matrix is now the identity. Reading off the final column gives $(x,y,z)=(1,2,3)$. Substitution gives $4+3=7$, $1+2+3=6$, and $1+6=7$.
