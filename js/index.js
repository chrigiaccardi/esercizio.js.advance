let app = document.querySelector(".app");
// Funzioni Generiche
function creaElemento(tag, options = {}) {
  const elemento = document.createElement(tag);
  if (options.padre) {
    options.padre.appendChild(elemento);
  }
  if (options.text !== undefined) {
    elemento.textContent = options.text;
  }
  if (options.classi) {
    elemento.classList.add(...options.classi);
  }
  if (options.attributi) {
    for (const [chiave, valore] of Object.entries(options.attributi)) {
      elemento.setAttribute(chiave, valore);
    }
  }
  return elemento;
}

async function getListaCitta(nomeCitta) {
  const url = "citylist.json";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Api ${response.status}`);
    let data = await response.json();
    return data.results
      .filter((loc) => loc.city === nomeCitta)
      .map((loc) => ({
      id: loc.id,
      name: loc.name,
      currentAQI: loc.currentAQI
    }));
  } catch (error) {
    console.warn(`Errore per ${nomeCitta}:`, error.message);
  }
}
getListaCitta("Milano").then((stazioni) => {
  console.log("STAZIONI:", stazioni);
  console.log("PRIMA:", stazioni[0]);
  console.log("ID:", stazioni[0]?.id);
  console.log("NAME:", stazioni[0]?.name);
  console.log("AQI:", stazioni[0]?.currentAQI); // ← undefined?
});

const titolo = creaElemento("h1", { text: "Monitor Qualità Aria", padre: app });
const listaCitta = creaElemento("ul", {
  id: "lista-citta",
  classi: ["lista-citta"],
  padre: app,
});

