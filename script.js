const ADMIN_PASSWORD = "admin123";

// Global data
let userData = {
    namaLengkap: "",
    namaPanggilan: "",
    asalKota: "",
    instagram: "",
    pesan: ""
};

// MUSIC CONTROL
let musicPlaying = false;
const bgMusic = document.getElementById("bgMusic");
const toggleMusicBtn = document.getElementById("toggleMusic");

toggleMusicBtn.addEventListener("click", () => {
    if (musicPlaying) {
        bgMusic.pause();
        toggleMusicBtn.textContent = "🎵 Musik: OFF";
    } else {
        bgMusic.play();
        toggleMusicBtn.textContent = "🎵 Musik: ON";
    }
    musicPlaying = !musicPlaying;
});

// START BUTTON
document.getElementById("startBtn").addEventListener("click", () => {
    changePage("landingPage", "layer1");
});

// LAYER 1
document.getElementById("nextBtn1").addEventListener("click", () => {
    const namaLengkap = document.getElementById("namaLengkap").value.trim();
    const namaPanggilan = document.getElementById("namaPanggilan").value.trim();

    if (!namaLengkap || !namaPanggilan) {
        alert("Isi dulu dong nama kamu 🥺");
        return;
    }

    userData.namaLengkap = namaLengkap;
    userData.namaPanggilan = namaPanggilan;

    document.getElementById("greetingText").textContent = `Hai ${namaPanggilan}! 👋`;
    changePage("layer1", "layer2");
});

// LAYER 2
document.getElementById("nextBtn2").addEventListener("click", () => {
    const asalKota = document.getElementById("asalKota").value.trim();

    if (!asalKota) {
        alert("Asal kota harus diisi 🏙️");
        return;
    }

    userData.asalKota = asalKota;
    changePage("layer2", "layer3");
});

// LAYER 3 — Button main-main
let yesBtnSize = 1;
const btnTidak = document.getElementById("btnTidak");
const btnBoleh = document.getElementById("btnBoleh");

btnTidak.addEventListener("click", () => {
    yesBtnSize += 0.2;
    btnBoleh.style.transform = `scale(${yesBtnSize})`;

    const container = document.querySelector("#layer3 .button-container");
    const rect = container.getBoundingClientRect();

    const randomX = Math.random() * (rect.width - btnTidak.offsetWidth);
    const randomY = Math.random() * (rect.height - btnTidak.offsetHeight);

    btnTidak.style.position = "absolute";
    btnTidak.style.left = randomX + "px";
    btnTidak.style.top = randomY + "px";
});

btnBoleh.addEventListener("click", () => {
    yesBtnSize = 1;
    btnBoleh.style.transform = "scale(1)";
    btnTidak.style.position = "static";
    changePage("layer3", "layer4");
});

// LAYER 4 — Instagram
document.getElementById("nextBtn4").addEventListener("click", () => {
    const instagram = document.getElementById("instagram").value.trim();

    if (!instagram) {
        alert("Isi username Instagram dulu 😅");
        return;
    }

    userData.instagram = instagram;
    changePage("layer4", "layer5");
});

// LAYER 5 — Submit
document.getElementById("submitBtn").addEventListener("click", () => {
    const pesan = document.getElementById("pesan").value.trim();

    if (!pesan) {
        alert("Tulis pesan dulu dong 💕");
        return;
    }

    userData.pesan = pesan;
    userData.timestamp = new Date().toLocaleString("id-ID");

    saveResponse(userData);

    document.getElementById("successMessage").innerHTML =
        "<strong>Data berhasil dikirim! 🎉</strong><br>follow aja jangan malu-malu 😆";

    document.getElementById("successMessage").classList.add("active");

    setTimeout(() => {
        window.location.href = "instagram://user?username=djihd_";

    }, 2000);
});


// ======================
// STORAGE FIXED
// ======================
function saveResponse(data) {
    const list = JSON.parse(localStorage.getItem("responses") || "[]");
    list.push(data);
    localStorage.setItem("responses", JSON.stringify(list));
}

function loadResponses() {
    return JSON.parse(localStorage.getItem("responses") || "[]");
}

function displayResponses() {
    const responsesList = document.getElementById("responsesList");
    responsesList.innerHTML = "Memuat data...";

    const data = loadResponses();

    if (data.length === 0) {
        responsesList.innerHTML =
            '<p style="color:white; text-align:center;">Belum ada teman yang kenalan 😊</p>';
        return;
    }

    responsesList.innerHTML = "";

    data
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .forEach((res) => {
            const div = document.createElement("div");
            div.className = "response-card";
            div.innerHTML = `
                <h3>👤 ${res.namaPanggilan}</h3>
                <p><strong>Nama Lengkap:</strong> ${res.namaLengkap}</p>
                <p><strong>Asal Kota:</strong> ${res.asalKota}</p>
                <p><strong>Instagram:</strong> @${res.instagram}</p>
                <p><strong>Pesan:</strong></p>
                <p style="background:#eee; padding:12px; border-radius:8px;">${res.pesan}</p>
                <p style="color:#aaa; font-size:0.85rem;"><strong>Waktu:</strong> ${res.timestamp}</p>
            `;
            responsesList.appendChild(div);
        });
}

// ======================
// ADMIN PAGE
// ======================
document.getElementById("refreshBtn").addEventListener("click", displayResponses);

// ======================
// PAGE SWITCHER
// ======================
function changePage(from, to) {
    document.getElementById(from).classList.remove("active");
    document.getElementById(to).classList.add("active");
}

// ======================
// PASSWORD MODAL
// ======================
const passwordModal = document.getElementById("passwordModal");
const submitPasswordBtn = document.getElementById("submitPassword");
const cancelPasswordBtn = document.getElementById("cancelPassword");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === "A") {
        passwordModal.style.display = "flex";
    }
});

submitPasswordBtn.addEventListener("click", () => {
    if (passwordInput.value === ADMIN_PASSWORD) {
        passwordModal.style.display = "none";
        passwordInput.value = "";

        displayResponses();
        changePage("landingPage", "adminPage");
    } else {
        passwordError.textContent = "Password salah!";
    }
});

cancelPasswordBtn.addEventListener("click", () => {
    passwordModal.style.display = "none";
    passwordInput.value = "";
});

