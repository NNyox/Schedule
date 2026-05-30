import { Data, to12h } from "./functions.js";

// if ("serviceWorker" in navigator) {
//   navigator.serviceWorker.register(`/service-worker.js`);
// }

function paintStatus() {
  let date = new Date();
  let dayNow = date.toLocaleString("en", { weekday: "long" }).toLowerCase();
  let hourNow = date.toLocaleTimeString("en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  document.querySelector(".hourNow").textContent = to12h(hourNow);

  for (let person in Data) {
    let day = Data[person][dayNow];
    let status = document.querySelector(`persons > .${person} status`);

    if (Data[person][dayNow] == "free") {
      status.textContent = "Dia libre";
      continue;
    } else if (day != "free") {
      let schedule = day.schedule;

      if (hourNow < day.start || hourNow >= day.end) {
        document
          .querySelector(
            `persons > .${person} schedules > #schedule${schedule.length - 1}`,
          )
          .classList.remove("active");
        if (hourNow < day.start) {
          status.textContent = "Antes de clase";
          continue;
        } else if (hourNow >= day.end) {
          status.textContent = "Después de clase";
          continue;
        }
      }

      for (
        let scheduleIndex = 0;
        scheduleIndex < schedule.length;
        scheduleIndex++
      ) {
        let start = schedule[scheduleIndex].start;
        let end = schedule[scheduleIndex].end;

        if (hourNow >= start && hourNow < end) {
          document
            .querySelector(
              `persons > .${person} schedules > #schedule${scheduleIndex}`,
            )
            .classList.add("active");
          status.textContent = "En clase";
          break;
        } else if (
          hourNow >= end &&
          hourNow < schedule[scheduleIndex + 1].start
        ) {
          document
            .querySelector(
              `persons > .${person} schedules > #schedule${scheduleIndex}`,
            )
            .classList.remove("active");
          status.textContent = "En receso";
        }
      }
    }
  }
}

setInterval(paintStatus, 500);
