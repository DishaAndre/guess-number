let attempts = 0;

async function submitGuess() {
  const guess = document.getElementById("guessInput").value;
  attempts++;

  const res = await fetch('/guess', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ guess })
  });

  const data = await res.json();

  document.getElementById("result").innerText = data.message;
  document.getElementById("attempts").innerText = "Attempts: " + attempts;
}

async function resetGame() {
  await fetch('/reset', { method: 'POST' });

  attempts = 0;
  document.getElementById("result").innerText = "";
  document.getElementById("attempts").innerText = "";
}