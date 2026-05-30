import { actualDay } from "../charge.js";
import { updateURL } from "../charge.js";
import { actualWindow, actualSubwindow } from "../charge.js";
import { createClones } from "../functions.js";

//#region Calendar
let dayContainer = document.querySelector("day");
let dayTitle = document.querySelector("#Day > windowTitle > span");
function paintDay(day, spanish) {
  dayContainer.innerHTML = "";
  updateURL({ windoww: actualWindow, subwindow: actualSubwindow, day: day });
  dayTitle.textContent = `📚 Dia ${spanish} 📚`;
  createClones("day", `${day}`, true);
}

document.querySelectorAll("button.open.Day").forEach((e) => {
  e.addEventListener("click", () => {
    paintDay(e.id, e.textContent);
  });
});

//#region Day
if (actualDay) {
  paintDay(actualDay, document.getElementById(actualDay).textContent);
}
//#endregion
//#endregion