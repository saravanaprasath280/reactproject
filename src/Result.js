function Result({ secretNumber, term }) {
  const guess = parseInt(term, 10);
  let resultMessage = '';

  if (!isNaN(guess)) {
    if (guess > secretNumber) {
      resultMessage = 'Try lower 🔽';
    } else if (guess < secretNumber) {
      resultMessage = 'Try higher 🔼';
    } else {
      resultMessage = '🎉 Correct! You guessed it!';
    }
  } else {
    resultMessage = '❗ Please enter a valid number';
  }

  return <div className="result">{resultMessage}</div>;
}

export default Result;
