"use strict";


navigator.geolocation.getCurrentPosition((position) => {

    console.log("Location fetched");
    const {latitude: lat, longitude: long} = position.coords;
    const map = L.map('map').setView([lat, long], 14);
    
    
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    

    const popupOptions = {
        autoClose: false,
        closeButton: false,
        closeOnClick: false,
        // className: ""
    };
    
    map.on("click", (e) => {
        console.log(e);

        const {lat, lng} = e.latlng;
        const mark = L.marker([lat, lng], {
            pane: 'markerPane'
        });

        mark.addTo(map)
        .bindPopup(L.popup(popupOptions))
        .setPopupContent("Current Location")
        .openPopup();

        mark.addEventListener("click", () => {
            console.log("Yes");
            map.setView([lat, lng], 13, {
                aniamte: true,
            });
        })


    })

}, () => {

});



