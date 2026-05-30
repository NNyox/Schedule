import { Data, to12h } from "../functions.js"

let homeworks = JSON.parse(localStorage.getItem("homeworks") ?? `[]`);
function save() {
  localStorage.setItem("homeworks", JSON.stringify(homeworks));
}
//#region verify time
homeworks = homeworks.filter(
  (homework) => new Date().toISOString() <= homework.datetime
);
save()
//#endregion

//#region erase
function erase(homework) {
  let id = homework.dataset.id;
  Swal.fire({
    title: "¡Advertencia!",
    text: `Desea eliminar su tarea con id: ${id}`,
    icon: "question",
    confirmButtonText: "Eliminar",
    showCancelButton: true,
    cancelButtonText: "Cancelar",
  }).then(result => {
    if (result.isConfirmed) {
      homeworks.splice(id, 1);
      save();
      paintHomeworks();
      Swal.fire("¡Eliminada!", "¡Su tarea ha sido eliminada exitosamente!", "success");
    } else if (result.isDenied) {
      Swal.fire("¡Cancelado!", "¡Su tarea no se ha eliminado!", "success");
    };
  });
}

function setErase() {
  document.querySelectorAll("homework").forEach((hw) => {
    let eraseCard = hw.querySelector("erase");
    let event;

    hw.addEventListener("pointerdown", () => {
      eraseCard.style.opacity = "1"
      event = setTimeout(() => {
        erase(hw);
      }, 1400)
    })
    function remove() {
      eraseCard.style.opacity = "0";
      clearTimeout(event);
    }
    hw.addEventListener("pointerup", remove)
    hw.addEventListener("pointerleave", remove)
  })
}
//#endregion

//#region paint
let homeworksDoc = document.querySelector("homeworks");

function paintHomeworks() {
  homeworksDoc.innerHTML = "";
  homeworks.forEach((homework) => {
    let homeworkDiv = document.createElement("homework");
    homeworkDiv.dataset.id = homeworks.indexOf(homework);

    let date = document.createElement("date");
    date.classList.add("container1");
    date.textContent = `${new Date(homework.datetime).toLocaleString("es", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })} ${to12h(homework.datetime.split("T")[1])}`; // separa la T de "2026-08-12T00:01" y usa solo el tiempo

    let assignment = document.createElement("assignment");
    assignment.classList.add("container1");
    assignment.textContent = homework.assignment;

    let title = document.createElement("homeworkTitle");
    title.classList.add("container2");
    title.textContent = homework.title;

    let erase = document.createElement("erase");
    erase.textContent = "Remover tarea";

    homeworkDiv.appendChild(date);
    homeworkDiv.appendChild(assignment);
    homeworkDiv.appendChild(title);
    homeworkDiv.appendChild(erase);

    homeworksDoc.appendChild(homeworkDiv);
    setErase();
  });
}
paintHomeworks();
//#endregion

//#region Add
function saveHomework(datetime, assignment, homeworkTitle) {
  let object = {
    datetime: datetime,
    assignment: assignment,
    title: homeworkTitle,
  };
  homeworks.push(object);
  save();
  paintHomeworks();
  Swal.fire({
    title: "¡Tarea guardada!",
    text: "¡Su tarea se guardó con éxito y está disponible en el apartado de tareas!",
    icon: "success",
  });
}

function error(message) {
  Swal.fire({
    title: "¡Error al guardar tarea!",
    text: message,
    icon: "error",
  });
}

document.getElementById("add").addEventListener("click", () => {
  let datetime = document.getElementById("datetime").value;
  if (!datetime) {
    return error("Faltan datos en la fecha u hora");
  } else if (new Date().toISOString() > datetime) {
    return error("La fecha y hora no pueden ser menor que la actual");
  }

  let assignment = document.getElementById("assignment").value;
  if (!assignment) {
    return error("La asignatura no puede estar vacía");
  }

  let homeworkTitle = document.getElementById("homeworkTitle").value;
  if (!homeworkTitle) {
    return error("El título de la tarea no puede estar vacio");
  }

  saveHomework(datetime, assignment, homeworkTitle);
});
//#endregion