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
    } return elemento;
};

async function getListaCitta(nomeCitta) {
  const url = "citylist.json";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Api ${response.status}`);
    const data = await response.json();
    return data.results
      .filter((loc) => loc.city === nomeCitta)
      .map((loc) => ({
        id: loc.id,
        name: loc.name,
        city: loc.city,
        currentAQI: loc.currentAQI,
      }));

  } catch (error) {
    console.warn(`Fallback per ${nomeCitta}:`, error.message);
  } return [{
    id: `Finto - ${nomeCitta}`,
    name: `${nomeCitta} - Demo`,
    city: nomeCitta
  }]
}



const titolo = creaElemento("h1", { text: "Monitor Qualità Aria", padre: app });
const listaCitta = creaElemento("ul", {
  id: "lista-citta",
  classi: ["lista-citta"],
  padre: app,
});
async function renderListaCitta(nomeCitta) {
  const stazioni = await getListaCitta(nomeCitta);
  const ul = document.querySelector(".lista-citta");
  ul.innerHTML = "";

  const li = creaElemento("li", {
    attributi: { dataLocationId: stazione.id
  },
    
  })
}

getListaCitta("Torino").then(console.log);


