const secret = Math.floor(Math.random() * 10) + 1;
document.getElementById("check").onclick = () => {
  const guess = Number(document.getElementById("guess").value);
  document.getElementById("result").textContent =
    guess === secret ? "Correct!" : guess > secret ? "Too high!" : "Too low!";
};
