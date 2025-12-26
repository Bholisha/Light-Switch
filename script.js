let btn = document.getElementById("toggle-light");

btn.addEventListener("click", function () {
  document.body.classList.toggle("light-on");
  document.body.classList.toggle("light-off");

  if (document.body.classList.contains("light-on")) {
    btn.innerText = "Turn OFF Light";
  } else {
    btn.innerText = "Turn ON Light";
  }
});
