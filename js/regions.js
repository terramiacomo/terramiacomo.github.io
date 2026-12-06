const regions = [
    { name: "Abruzzo", count: 9 },
    { name: "Basilicata", count: 13 },
    { name: "Calabria", count: 53 },
    { name: "Campania", count: 3 },
    { name: "Emilia Romagna", count: 3 },
    { name: "Lazio", count: 14 },
    { name: "Liguria", count: 12 },
    { name: "Lombardia", count: 51 },
    { name: "Marche", count: 7 },
    { name: "Molise", count: 12 },
    { name: "Piemonte", count: 13 },
    { name: "Puglia", count: 26 },
    { name: "Sardegna", count: 7 },
    { name: "Sicilia", count: 33 },
    { name: "Toscana", count: 8 },
    { name: "Trentino", count: 13 },
    { name: "Umbria", count: 7 },
    { name: "Veneto", count: 9 }
];

const galleryContainer = document.getElementById('gallery');

regions.forEach(region => {
    // 1. Skip if the value is 0
    if (region.count === 0) return;

    // 2. Create the Header HTML
    let regionHTML = `
        <div class="row s-gallery__header">
            <div class="column xl-12 section-header-wrap">
                <h3 class="text-display-title">${region.name.toUpperCase()}</h3>
            </div>
        </div>
        <div class="gallery-small-items grid-cols grid-cols--wrap">`;

    // 3. Loop to create the individual image items
    for (let i = 1; i <= region.count; i++) {
        regionHTML += `
            <div class="gallery-small-items__item grid-cols__column">
                <a href="images/regions/${region.name}/${i}@2x.jpeg" class="gallery-small-items__item-thumb glightbox">
                    <img src="images/regions/${region.name}/${i}.jpeg"
                         onerror="if(!this.dataset.fallback){this.dataset.fallback='1';this.src='images/regions/${region.name}/${i}.jpg';const p=this.closest('a');if(p)p.href='images/regions/${region.name}/${i}@2x.jpg';}"
                         alt="${region.name} photo ${i}">
                </a>
            </div>`;
    }

    // 4. Close the gallery items div
    regionHTML += `</div>`;

    // 5. Append the full region block to the gallery section
    galleryContainer.innerHTML += regionHTML;
});

// 6. Reinitialize GLightbox for dynamically added elements
if (typeof GLightbox !== 'undefined') {
    GLightbox({
        selector: '.glightbox',
        zoomable: false,
        touchNavigation: true,
        loop: false,
        autoplayVideos: true
    });
}