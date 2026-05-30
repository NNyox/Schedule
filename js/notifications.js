let clicks = 0;
document.addEventListener("click", () => {
  if (clicks == 1) {
    Notification.requestPermission().then((permission) => {
      Swal.fire(permission);
    });
    return;
  } else {
    return;
  }
  clicks++;
})