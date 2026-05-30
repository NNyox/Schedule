export async function checkConnection() {
  try {
    await fetch("https://www.google.com", { mode: "no-cors" });
    return true;
  } catch {
    return false;
  }
}

checkConnection().then((isConnected) => {
  if (!isConnected) {
    document.querySelectorAll("button").forEach((e) => {
      if (e.classList.contains("close")) {
        e.textContent = "X";
      } else {
        e.textContent = "O";
      }
    });
  }
});
