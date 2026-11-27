// חלק ג': משחק ניחושים V1
let playAgain = true;

// לולאה חיצונית לניהול משחקים חוזרים
while (playAgain) {
  // איפוס המשתנים והגרלת מספר סודי חדש בכל תחילת סיבוב
  const secretNumber = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let guess = 0;

  while (guess !== secretNumber) {
    const input = prompt("נחשי מספר בין 1 ל-20:");

    // אם המשתמשת לחצה על ביטול (Cancel) - יוצאים מהסיבוב
    if (input === null) {
      break;
    }

    guess = Number(input);
    attempts++;

    if (guess < secretNumber) {
      alert("נמוך מדי! נסי שוב.");
    } else if (guess > secretNumber) {
      alert("גבוה מדי! נסי שוב.");
    }
  }

  // הודעת סיום במידה והסיבוב הסתיים בניצחון
  if (guess === secretNumber) {
    let feedback = "";

    if (attempts <= 3) {
      feedback = "מדהים! ניחוש מהיר במיוחד!";
    } else if (attempts <= 6) {
      feedback = "כל הכבוד! תוצאה טובה מאוד.";
    } else {
      feedback = "הצלחת! בפעם הבאה זה ייקח פחות ניסיונות.";
    }

    const finalMessage = `ניצחת! המספר הסודי היה ${secretNumber}.\nמספר ניסיונות: ${attempts}.\n${feedback}`;
    alert(finalMessage);
    console.log(finalMessage);
  }

  // שאלה האם לשחק סיבוב נוסף
  playAgain = confirm("האם תרצי לשחק שוב?");
}