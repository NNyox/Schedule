import { openWindow, closeWindow, createClones, Data } from "./functions.js";

export let searchParams = new URLSearchParams(window.location.search);
export let actualWindow = searchParams.get("window") || "Main";
export let actualSubwindow = searchParams.get("subwindow");
export let actualDay = searchParams.get("day");

export function updateURL({ windoww = "Main", subwindow = null, day = null }) {
  let actualWindow = `?window=${windoww}`;
  let actualSubwindow = subwindow ? `&subwindow=${subwindow}` : "";
  let actualDay = day ? `&day=${day}` : "";
  if (subwindow) {
    openWindow(subwindow);
    document
      .querySelectorAll(
        `window:not(#${subwindow}), subwindow:not(#${subwindow})`,
      )
      .forEach((e) => {
        closeWindow(e.id);
      });
  } else {
    openWindow(windoww);
    document
      .querySelectorAll(`window:not(#${windoww}), subwindow:not(#${windoww})`)
      .forEach((e) => {
        closeWindow(e.id);
      });
  }
  window.history.replaceState(
    {},
    "",
    `index.html${actualWindow}${actualSubwindow}${actualDay}`,
  );
}
updateURL({
  windoww: actualWindow,
  subwindow: actualSubwindow,
  day: actualDay,
});

document.querySelectorAll("button.open").forEach((e) => {
  e.addEventListener("click", () => {
    if (document.getElementById(e.classList[1]).tagName == "WINDOW") {
      actualWindow = e.classList[1];
      actualSubwindow = null;
    } else if (document.getElementById(e.classList[1]).tagName == "SUBWINDOW") {
      actualSubwindow = e.classList[1];
    }
    updateURL({ windoww: actualWindow, subwindow: actualSubwindow });
  });
});

document.querySelectorAll("button.close").forEach((e) => {
  e.addEventListener("click", () => {
    if (document.getElementById(e.classList[1]).tagName == "WINDOW") {
      actualWindow = "Main";
      actualSubwindow = null;
    } else if (document.getElementById(e.classList[1]).tagName == "SUBWINDOW") {
      actualSubwindow = null;
    }
    updateURL({ windoww: actualWindow, subwindow: actualSubwindow });
  });
});

export let student = localStorage.getItem("student");
const background = document.querySelector("background");
const scalable = document.querySelector("background > scalable");

const title = scalable.querySelector("windowTitle > span");
const text = scalable.querySelector(".text");
const image = scalable.querySelector(".image");

let animationTime = 700;
function paintCourses(student) {
  let assignature = document.getElementById("assignment");
  for (let course of Data[student]["courses"]) {
    let option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    assignature.appendChild(option);
  }
}

function enter() {
  background.removeEventListener("click", enter);
  scalable.style.scale = "15";
  background.style.backgroundColor = "transparent";
  background.style.pointerEvents = "none";
  setTimeout(() => {
    background.style.display = "none";
  }, animationTime);

  if (!student) {
    Swal.fire({
      title: "¡Hola y bienvenid@!",
      text: "¿Quién está usando el sistema?",
      icon: "question",
      allowOutsideClick: false,
      confirmButtonText: "Mynor",
      showDenyButton: true,
      denyButtonText: "Yubana",
    }).then((result) => {
      let person;
      if (result.isConfirmed) {
        person = "Mynor";
      } else if (result.isDenied) {
        person = "Yubana";
      }
      student = person;
      localStorage.setItem("student", person);
      paintCourses(student);
    });
  } else {
    paintCourses(student);
  }
}

title.style.animation = `pulse ${animationTime}ms linear backwards`;
text.style.animation = `pulse ${animationTime}ms linear backwards`;

setTimeout(() => {
  title.textContent = "¡Ya hemos cargado todo!";
  text.textContent = "¡Muchas gracias por tu paciencia!";
}, animationTime / 2);

image.style.animation = `rotate ${animationTime * 2}ms linear infinite`;
background.addEventListener("click", enter);