# CICD Front-End Development Assignment

## Assignment 02 · Create a New Website from Scratch (Fitness / Wellness)

## Project Description

- I built GATER MVP–V1 as a single-page fitness and wellness site featuring three recipes I make and eat.
- GATER stands for Getting America To Eat Right.
- I used semantic HTML and CSS Flexbox to build a responsive layout, and chose the colors using my GATER mascot as a reference.
- JavaScript lets visitors show or hide the GATER introduction and open or close each recipe independently.
- I set up ChatGPT as my project assistant and tutor by giving it Somya’s assignment, prompt engineering lessons, and other CICD course materials.
- I used prompt chaining - ChatGPT and I wrote and reviewed each prompt together. We talked through what it asked for and why it was designed that way so I could learn each step as I built the site.
- I gave those prompts to Aggi, my Antigravity coding agent, and asked it to explain what it changed and why.
- I tested the results myself in DevTools and Live Server, then used what I found to guide the next prompt, for example: on my large monitor the recipe cards lined up 3 wide. However, on my 1024px laptop with side tabs open, they lined up 2 wide and made the 3rd card show below them and full page width so I tested different card start widths in Chrome DevTools, then manually set `flex: 1 1 280px` in `style.css`, verified that all three recipe cards fit in one row on my 1024px laptop with side tabs open and used what I learned to guide the next prompt. [View the GATER MVP–V1 prompt chain](prompt-chain/prompt-chain.md)

## Desktop Screenshots

![Desktop view of the GATER header, mascot, short introduction, and What is GATER button](screenshots/desktop/01_gater-home.png)

![Desktop view of the hero section with the What is GATER welcome message expanded](screenshots/desktop/02_gater-what_is.png)

![Desktop view of all three recipe cards side by side in one row with aligned photos and Show Recipe buttons](screenshots/desktop/03_gater-recipes.png)

![Desktop view with Crispy Oven-Baked Wings recipe expanded while Meatza and Cheesecake remain collapsed](screenshots/desktop/04_gater-recipes-expanded_01.png)

![Desktop view with Meatza and Cheesecake recipes expanded while Crispy Oven-Baked Wings remains collapsed](screenshots/desktop/05_gater-recipes-colapsed_01-expanded_02.png)

![Desktop view of the About section and footer below the recipes](screenshots/desktop/06_gater-about.png)

## Mobile Screenshots

![Mobile view at 440px width showing the stacked hero section with GATER heading, mascot, intro, and What is GATER button](screenshots/mobile/mobile_01_home.png)

![Mobile view showing the stacked Meatza and Wings recipe cards](screenshots/mobile/mobile_02_recipes.png)

![Mobile view showing the Meatza recipe details expanded](screenshots/mobile/mobile_03_recipes-expanded.png)

![Mobile view showing the collapsed Crispy Oven-Baked Wings card](screenshots/mobile/mobile_04_recipes_02.png)

![Mobile view showing the Crispy Oven-Baked Wings recipe details expanded](screenshots/mobile/mobile_05_recipes_02-expanded.png)

![Mobile view showing the Cheesecake card, About section, and footer](screenshots/mobile/mobile_06_about.png)

## Checklist and AI Pre-Submission review

[View Student's Pre-Submission review](docs/FINAL_REVIEW.md)

[View Checklist](docs/deliverables-checklist.MD)
