# JS PvP OOP Game

A JavaScript battle game built with Object-Oriented Programming. Animals (Dog, Cat, Snake) fight each other and can fuse into Mutants with special abilities like poison, mega charge, and explosion.

## Learning Goals

This project is part of my journey to become a **Software Tester**. It is the most test-focused project in my portfolio:

- Already includes **Jest unit tests** for each animal class
- Practice writing test cases for OOP logic: attack, defense, level up, fusion
- Understanding code coverage: which methods are tested, which are missing
- Identifying boundary cases: what happens when HP reaches 0? Can a Mutant fight itself?

## Tech Stack

- JavaScript (OOP)
- Jest

## Running Tests

```bash
npm install
npm test
```

## Test Files

| File | What it tests |
|---|---|
| `cat.test.js` | Cat class creation and lick ability |
| `dog.test.js` | Dog class creation and bark ability |
| `snake.test.js` | Snake class and poison ability |
| `animal.test.js` | Base Animal class: attack, sleep, log |
| `mutant.test.js` | Mutant fusion, megaCharge, explode |
| `level.test.js` | Level up logic after defeating an enemy |
