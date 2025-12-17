let melihOlcek = 1;
let resimOlcek = 1;

function melihBuyut() {
    const melihBtn = document.getElementById('melih-btn');
    const resim = document.getElementById('ana-resim');
    const mesaj = document.getElementById('mesaj');

    // Melih ve resim devleşiyor
    melihOlcek += 0.5;
    resimOlcek += 0.15;

    melihBtn.style.transform = `scale(${melihOlcek})`;
    resim.style.transform = `scale(${resimOlcek})`;
    mesaj.innerText = "Doğru yoldasın, Melih'in sevgisi sığmıyor! 🚀";

    if (melihOlcek > 6) {
        mesaj.innerHTML = "❤️ Evet Melih daha çokk seviyorr zaaxd ❤️";
        document.getElementById('sude-btn').style.display = "none"; // Sude butonu sonunda kaybolur
        document.body.style.backgroundColor = "#fff176";
        resim.style.transform = `scale(${resimOlcek}) rotate(5deg)`;
    }
}

function sudeTiklandi() {
    const mesaj = document.getElementById('mesaj');
    // Sude'ye basınca Melih butonu yine büyüsün (zorunlu seçim için)
    melihBuyut(); 
    mesaj.innerText = "Yanlış! Ama bak Melih'in sevgisi hala büyüyor... 😜";
}
