const kompetencerToggle = document.getElementById("kompetencerToggle");
const kompetencerListe = document.getElementById("kompetencerListe");

kompetencerToggle.addEventListener("click", () => {
  kompetencerListe.classList.toggle("hidden");
});

const styrkerToggle = document.getElementById("styrkerToggle");
const styrkerListe = document.getElementById("styrkerListe");

styrkerToggle.addEventListener("click", () => {
  styrkerListe.classList.toggle("hidden");
});
