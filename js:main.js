let clicks = 0;

document.addEventListener("DOMContentLoaded", () => {

  const logo = document.getElementById("logo");

  logo.addEventListener("click", () => {

    clicks++;

    if (clicks === 5) {
      alert("…algo ha cambiado en el Desván");
      document.body.style.filter = "hue-rotate(40deg)";
    }

  });

});