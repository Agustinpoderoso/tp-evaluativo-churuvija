// Acordeón: abrir/cerrar materias por año
const botones = document.querySelectorAll(".accordion-btn");
botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const contenido = boton.nextElementSibling;
    contenido.style.display = contenido.style.display === "block" ? "none" : "block";
  });
});

// Mostrar/ocultar descripción en tarjetas
function toggleExtra(btn) {
  const extra = btn.nextElementSibling;
  if (extra.style.display === "block") {
    extra.style.display = "none";
    btn.textContent = "Ver más";
  } else {
    extra.style.display = "block";
    btn.textContent = "Ver menos";
  }
}

// Testimonios rotativos
let indice = 0;
const testimonios = document.querySelectorAll(".testimonio");
function mostrarTestimonio() {
  testimonios.forEach((t, i) => {
    t.style.display = i === indice ? "block" : "none";
  });
  indice = (indice + 1) % testimonios.length;
}
setInterval(mostrarTestimonio, 4000);
mostrarTestimonio();