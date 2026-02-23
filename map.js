import config from "./config.js";
import { getDeviceLocation } from "./geo.js";
import { laLouviere } from "./la-louviere.js";


async function init() { 
    const location= await getDeviceLocation()
    console.log(location) 
    if (location.lat){
        config.lat = location.lat
        config.long = location.lng
}
initMap()
}
init()

function initMap(){
// Création de la carte centrée
const map = L.map('map', {
    zoomControl: true
}).setView([config.lat,config.long], 10);

// Ajout de la couche OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Ajout du marqueur
const marker = L.marker([config.lat,config.long]).addTo(map);

// Ajout de l'infobulle au clic
marker.on('click', function() {
    marker.bindPopup("Je suis ici").openPopup();
});

const myMakers = L.layerGroup()
myMakers.addTo(map) 

const customIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', // image icône
    iconSize: [40, 40],        // taille
    iconAnchor: [10, 10],      // point d’ancrage
    popupAnchor: [0, -40]      // position popup
});

laLouviere(myMakers)

}
