# 🧠 TypeScript Memory Game

A highly interactive, object-oriented Memory Game built from scratch using **TypeScript**, **HTML5**, and **CSS3**. Test your memory by finding all the matching pairs!

## 🎮 Game Features

- **Object-Oriented Architecture:** Clean, scalable, and maintainable code using TypeScript Classes and Interfaces.
- **Start Screen & Preview:** A sleek start overlay that gives players a 2-second sneak peek of the cards before the game begins.
- **Rich Audio Experience:** Includes background music and interactive sound effects for flipping, matching, failing, and winning.
- **Dynamic Progress Bar:** A visual progress bar that updates automatically as you match cards.
- **Smart Logic:** Prevents double-clicking, rapid clicking bugs, and handles audio overlap perfectly.

## 📸 Screenshots

<img width="1354" height="858" alt="Screenshot 2026-04-19 203013" src="https://github.com/user-attachments/assets/2f83d6bf-3730-4df1-a5a8-7dc0c60d185a" />


<img width="1138" height="857" alt="screen" src="https://github.com/user-attachments/assets/8dc0bfa0-e1c0-4992-beb1-c88c87273924" />


<img width="1382" height="866" alt="gamePlay" src="https://github.com/user-attachments/assets/d956f393-b5d1-4199-af1a-b238d9aa706f" />


<img width="1905" height="909" alt="Screenshot 2026-04-19 202957" src="https://github.com/user-attachments/assets/f11f1beb-26e9-4e80-9660-034cc3511c26" />

## 🛠️ Tech Stack

- **TypeScript** (Strict Mode, ES Modules)
- **HTML5**
- **CSS3** (CSS Grid, Flexbox, Transitions)

## 📂 Project Structure

The project follows a clean architecture separating the logic into models and interfaces:
```text
├── assets/             # Audio files and Images
├── src/                
│   ├── Interfaces/     # ICard.ts (Contracts)
│   ├── Models/         # Card.ts (Blueprint)
│   └── app.ts          # Main Game Engine
├── index.html          # UI Skeleton
├── style.css           # Styling and Animations
├── tsconfig.json       # TypeScript Configuration

