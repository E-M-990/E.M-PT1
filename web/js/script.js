/* JavaScript de Mula Informàtica · Autor: Edgar Mula
   Fa dues coses: gestionar l'avís de galetes i el formulari. */

/* ---------- 1. AVÍS DE GALETES ---------- */
var avis = document.getElementById("avis-galetes");

// Llegeix l'elecció desada. try/catch: el navegador pot bloquejar l'emmagatzematge
function llegirEleccio() {
  try { return localStorage.getItem("galetes"); } catch (e) { return null; }
}

// Carrega el mapa (contingut de tercers) només amb consentiment
function aplicarEleccio(eleccio) {
  var mapa = document.getElementById("mapa");
  if (!mapa) { return; } // només existeix a contacte.html
  var acceptat = eleccio === "acceptades";
  if (acceptat) {
    mapa.src = mapa.dataset.src;   // ara sí que es connecta amb OpenStreetMap
  } else {
    mapa.removeAttribute("src");   // si es rebutja, es treu
  }
  mapa.hidden = !acceptat;
  document.getElementById("mapa-avis").hidden = acceptat;
}

// Desa la decisió, amaga l'avís i l'aplica
function decidir(eleccio) {
  try { localStorage.setItem("galetes", eleccio); } catch (e) {}
  avis.hidden = true;
  aplicarEleccio(eleccio);
}

document.getElementById("acceptar-galetes").addEventListener("click", function () { decidir("acceptades"); });
document.getElementById("rebutjar-galetes").addEventListener("click", function () { decidir("rebutjades"); });
document.getElementById("obrir-galetes").addEventListener("click", function () { avis.hidden = false; });

// En obrir la pàgina: si no hi ha decisió, es mostra l'avís
if (llegirEleccio()) {
  aplicarEleccio(llegirEleccio());
} else {
  avis.hidden = false;
}

/* ---------- 2. FORMULARI ---------- */
var formulari = document.getElementById("formulari");
if (formulari) {
  // "submit" només es dispara si la validació HTML5 (required, type...) és correcta
  formulari.addEventListener("submit", function (esdeveniment) {
    esdeveniment.preventDefault(); // no s'envia: GitHub Pages no té servidor per processar-ho
    document.getElementById("resultat").textContent =
      "Formulari validat correctament. És una demostració: no s'ha enviat cap dada.";
    formulari.reset();
  });
}
