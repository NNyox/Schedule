let effect = new Audio("./assets/audio/Effect.mp3");
let click = new Audio("./assets/audio/Click.mp3");

document.querySelectorAll("button").forEach((e) => {
  e.addEventListener("click", () => {
    click.play();
  });
});

document.querySelector("background").addEventListener("click", () => {
  effect.play();
});
