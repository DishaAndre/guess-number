# Guess The Number 

A simple and interactive web-based game where the user tries to guess a randomly generated number between **1 and 100**. 

---

## 🛠️ Technologies Used

* Node.js
* Express.js
* HTML
* CSS
* JavaScript

---

## 📁 Project Structure
```
guess-number/
│
├── app.js
├── package.json
├── package-lock.json
├── bin/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
├── README.md

```
---

## ⚙️ Installation & Setup

1. Clone the repository:

git clone https://github.com/DishaAndre/guess-number.git

2. Navigate to the project folder:

cd guess-number

3. Install dependencies:

npm install

4. Run the project:

npm start

5. Open in your browser:

http://localhost:3000

---

## 🧠 How It Works

* The server generates a random number between 1 and 100.
* The user enters a guess through the interface.
* The backend compares the guess with the generated number.
* Feedback is provided based on how close the guess is:

  * Very Close (difference ≤ 2)
  * Close (difference ≤ 5)
  * Otherwise Too High / Too Low
* The game continues until the correct number is guessed.

---

