const destinations = {
    watugunung: {
        name: "Watu Gunung",
        rating: "4.3 (6,311)",
        tag: "Water Park & Nature Retreat",
        desc: "Tempat istirahat bernuansa hijau dengan kolam renang, danau buatan, restoran, dan berbagai koleksi budaya Jawa. Suasana asri dengan pepohonan dan bebatuan alami menjadikannya tempat yang sangat direkomendasikan untuk liburan keluarga.",
        address: "Jl. Srikandi Raya No.1, Lerep Satu, Lerep, Kec. Ungaran Bar., Kabupaten Semarang, Jawa Tengah 50519",
        hours: "Selasa - Minggu: 08.00 - 17.00 (Senin Tutup)",
        price: "Rp 25.000 - Rp 30.000",
        mapUrl: "https://www.google.com/maps/dir//V9CQ%2BG3L+Watu+Gunung+Jl.+Srikandi+Raya+No.1+Lerep+Satu,+Lerep+Kec.+Ungaran+Bar.,+Kabupaten+Semarang,+Jawa+Tengah+50519",
        embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.083321528628!2d110.3842186!3d-7.1163155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7088b9024f2b93%3A0x6739b61d3680e6c2!2sWatu%20Gunung!5e0!3m2!1sid!2sid!4v1700000000000",
        images: [
            "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=400",
            "https://images.unsplash.com/photo-1580145032335-4b8f524fb9f1?auto=format&fit=crop&w=400",
            "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400"
        ]
    }
};

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0,0);
}

function showDetail(id) {
    const data = destinations[id];
    const detailContent = `
        <a class="btn-back" onclick="showPage('destinations')"><i class="fas fa-arrow-left"></i> Kembali</a>
        <div class="detail-grid">
            <div>
                <h1>${data.name}</h1>
                <p class="rating">⭐ ${data.rating}</p>
                <p><strong>${data.tag}</strong></p>
                <hr style="margin: 20px 0">
                <h3>Deskripsi</h3>
                <p>${data.desc}</p>
                <br>
                <div class="info-box">
                    <p><i class="fas fa-clock"></i> <strong>Jam Buka:</strong> ${data.hours}</p>
                    <p><i class="fas fa-ticket-alt"></i> <strong>Harga Tiket:</strong> ${data.price}</p>
                    <p><i class="fas fa-map-marked-alt"></i> <strong>Alamat:</strong> ${data.address}</p>
                </div>
                <br>
                <a href="${data.mapUrl}" target="_blank" class="btn-primary">Lihat di Google Maps</a>
            </div>
            <div>
                <iframe class="map-embed" src="${data.embedUrl}" allowfullscreen="" loading="lazy"></iframe>
                <h3>Galeri Foto</h3>
                <div class="gallery">
                    ${data.images.map(img => `<img src="${img}" alt="Gallery">`).join('')}
                </div>
            </div>
        </div>
    `;
    document.getElementById('detail-content').innerHTML = detailContent;
    showPage('detail');
}