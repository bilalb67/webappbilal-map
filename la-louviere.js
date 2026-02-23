import config from "./config.js";

export function laLouviere(calque) {

  fetch(config.apiUrlLalouv)
    .then(response => response.json())
    .then(data => {
      data.results.forEach(el => {
       L.marker([el.geopoint.lat,el.geopoint.lon]).addTo(calque);
    })
})
    .catch(error => {
        console.error('Erreur:', error);
    });
}

