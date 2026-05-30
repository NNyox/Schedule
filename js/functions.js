async function getData() {
  let response = await fetch("./js/schedule.json");
  return response.json();
}
export const Data = await getData();

// Fechas
// new Date('2025-04-05'); // 2025-04-05T00:00:00.000Z
// new Date('2025-04-05T14:30:00'); // con hora

export function to12h(time) {
  let hourArray = time.split(":");
  let ampm;
  let minutes = hourArray[1];
  let hours = parseInt(hourArray[0]);
  if (hours > 12) {
    ((hours -= 12), (ampm = "PM"));
  } else {
    ampm = "AM";
  }
  hours = hours.toString().padStart(2, "0");
  minutes = minutes.toString().padStart(2, "0");
  return `${hours}:${minutes}${ampm}`;
}

export function openWindow(windowName) {
  document.getElementById(windowName).style.opacity = "1";
  document.getElementById(windowName).style.pointerEvents = "all";
}
export function closeWindow(windowName) {
  document.getElementById(windowName).style.opacity = "0";
  document.getElementById(windowName).style.pointerEvents = "none";
}

export async function createClones(objetiveContainer, day, createStatus) {
  let dayNow =
    day ??
    new Date()
      .toLocaleString("en", { weekday: "long" })
      .toLowerCase();
  console.log(dayNow);

  for (let person in Data) {
    let clonePerson = document.querySelector("body > person").cloneNode(true);
    clonePerson.classList.add(person);
    clonePerson.querySelector("name").textContent = person;

    if (createStatus) {
      let day = Data[person][dayNow];
      if (Data[person][dayNow] != "free") {
        clonePerson.querySelector("status").textContent =
          `${to12h(day.start)} - ${to12h(day.end)}`;
      } else {
        clonePerson.querySelector("status").textContent = `Dia libre`;
      }
    }

    if (Data[person][dayNow] != "free") {
      let schedule = Data[person][dayNow]["schedule"];

      for (
        let scheduleIndex = 0;
        scheduleIndex < schedule.length;
        scheduleIndex++
      ) {
        let scheduleElement = document.createElement("schedule");
        scheduleElement.id = `schedule${scheduleIndex}`;

        let range = document.createElement("titles");
        range.classList.add("title1");
        range.textContent = `${to12h(schedule[scheduleIndex].start)} hasta las ${to12h(schedule[scheduleIndex].end)}`;

        let assignature = document.createElement("titles");
        assignature.classList.add("title2");
        assignature.textContent = `Asignatura: ${schedule[scheduleIndex].class}`;

        let classroom = document.createElement("titles");
        classroom.classList.add("title2");
        classroom.textContent = `Aula: ${schedule[scheduleIndex].classroom}`;

        scheduleElement.appendChild(range);
        scheduleElement.appendChild(assignature);
        scheduleElement.appendChild(classroom);
        clonePerson.querySelector("schedules").appendChild(scheduleElement);
      }
    }
    document.querySelector(objetiveContainer).appendChild(clonePerson);
  }
}
createClones("persons");
