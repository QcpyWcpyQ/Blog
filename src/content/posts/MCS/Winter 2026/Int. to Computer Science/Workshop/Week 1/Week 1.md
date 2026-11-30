---
title: "Week 1"
published: 2026-10-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Part 1 (Visual Studio Code)**

    1. Open VS Code and open the Desktop as the main folder.
    2. Create a folder called intro_to_cs.
    3. Restart VS Code and open intro_to_cs as the main folder.
    4. Create a file called file1.txt.
    5. Delete file1.txt.
    6. Create a folder called lab1.
    7. Inside the lab1 folder, create a file called lab1.txt.
    8. Add text to lab1.txt and save the file (Ctrl+S on Windows/Linux or Command+S on macOS).
    9. Copy the folder lab1 and paste it in the same place. Is there any difference between the two folders?
    10. Delete lab1 and its copy.

    **Answer to step 9.** The copy has a different folder name in the same directory. Both folders initially contain the same saved text, and editing one copy leaves the other independent.

---

- **Part 2 (Console Commands)**

    1. Using `mkdir`, create a folder called *lab1_console*.
    2. Using `touch`, create a file called *file1.txt*.
    3. Using `cd`, navigate inside *lab1_console*.
    4. Using `touch`, create a file called *exercise1.txt*.
    5. Using `cd`, go back to the *intro_to_cs* folder.
    6. Using `cp`, copy *file1.txt* into *lab1_console*.
    7. Using `mv`, move *exercise1.txt* from *lab1_console* to *intro_to_cs*.
    8. Using `rm`, delete *file1.txt*.
    9. Try to delete *lab1_console* using `rm`. What happens?
    10. Try again with the `-r` flag. What happens?

    **Solution.** Start in the *intro_to_cs* folder created in Part 1. Use *lab1_console* throughout Part 2, since it is the directory that contains *exercise1.txt*.

    ~~~sh
    mkdir lab1_console
    touch file1.txt
    cd lab1_console
    touch exercise1.txt
    cd ..
    cp file1.txt lab1_console/
    mv lab1_console/exercise1.txt .
    rm file1.txt
    rm lab1_console
    rm -r lab1_console
    ~~~

    Step 8 removes the original file in the working directory. Step 9 reports that *lab1_console* is a directory. Step 10 removes that directory and the copy of *file1.txt* inside it. The moved *exercise1.txt* remains in *intro_to_cs*.
