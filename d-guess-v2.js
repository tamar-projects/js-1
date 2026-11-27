// חלק ד': משחק ניחושים V2
// הגרלת מספר סודי שלם בין 1 ל-20
const secretNumber = Math.floor(Math.random() * 20) + 1;

// פונקציה שבודקת את הניחוש בעת לחיצה על כפתור
function checkGuess(guess) {
  if (guess < secretNumber) {
    alert("נמוך מדי! נסי מספר גדול יותר.");
  } else if (guess > secretNumber) {
    alert("גבוה מדי! נסי מספר קטן יותר.");
  } else {
    document.body.innerHTML = `<h1 style="color: green;">כל הכבוד! ניצחת! המספר הסודי הוא ${secretNumber}</h1>`;
  }
}

// בניית מחרוזת ה-HTML של 20 הכפתורים בלולאת for
let buttonsHTML = "<h1>נחשי את המספר הסודי (1–20)</h1>";

for (let i = 1; i <= 20; i++) {
  buttonsHTML += `<button onclick="checkGuess(${i})" style="margin: 5px; padding: 10px 15px; font-size: 16px;">${i}</button>`;
}

// הזרקת הכפתורים לדף פעם אחת בלבד
document.body.innerHTML = buttonsHTML;