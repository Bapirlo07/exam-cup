# Exam Cup

A football game for revising three Brunel second-year Computer Science modules on a phone:

- CS2605 Networks and Operating Systems
- CS2601 Software Development and Management
- CS2603 Fundamentals of Algorithms

Right answers keep the ball. The player takes the shots and makes the saves.

## How it plays

- **Match:** 90 minutes against one topic. A short pass is a true or false question; a through ball is harder but moves two steps up the pitch. Get into the box and time the shot. Lose the ball and you have to win it back, or dive for the save.
- **Penalties:** one question, one shot and one save per round, best of five.
- **Training:** every question answered wrongly comes back until it is right.
- **Mock paper:** 14 questions with the answers at the end.

There are 25 teams in three cups, one team per topic. 413 questions, of which 37 generate new numbers each time (heaps, fragmentation, Dijkstra, state machine traces and so on). Each answer gives a page in my revision notes.

## Run it

Open `index.html` in a browser. There is nothing to install or build. Progress is saved in the browser.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Layout and colours, light and dark |
| `scene.js` | Canvas drawing: the pitch, the shot and the save |
| `game.js` | Match rules, questions, screens and saved progress |
| `bank.js` | The question bank, grouped by topic |

To add a question, put a line under its topic in `bank.js`. The helpers at the top cover multiple choice (`M`), select all (`A`), true or false (`T`), ordering (`O`), matching (`P`) and generated questions (`G`).
