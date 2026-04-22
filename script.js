// 1. Tab Switching Logic (Sweets aur Decor ke beech switch karne ke liye)
function openSection(evt, sectionName) {
    var i, content, tablinks;

    // Pehle saari sections ko chhupao
    content = document.getElementsByClassName("content-section");
    for (i = 0; i < content.length; i++) {
        content[i].style.display = "none";
        content[i].classList.remove("active");
    }

    // Saare buttons se "active" class hatao
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Sirf chuni hui section dikhao aur button ko active karo
    document.getElementById(sectionName).style.display = "block";
    document.getElementById(sectionName).classList.add("active");
    evt.currentTarget.className += " active";
}

// 2. Cart Counter Logic
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert("Item aapke cart mein add ho gaya hai! 🛒");
}

// 3. Smart WhatsApp Routing Logic
function sendWhatsApp() {
    const name = document.getElementById('clientName').value;
    const service = document.getElementById('waService').value;
    const msg = document.getElementById('waMsg').value;

    if (name.trim() === "") {
        alert("Bhai, apna naam toh likh do!");
        return;
    }

    // Numbers: Sonu Bhai (Sweets) aur Tahir Bhai (Decor)
    const numSonu = "916393079226";
    const numTahir = "917235017672";

    // Chunao ke hisaab se number set karein
    let targetNum = (service === "Stage/Sehra Decor") ? numTahir : numSonu;

    // Message format karein
    const text = `*Naya Order (Website se)*\n\n*Naam:* ${name}\n*Service:* ${service}\n*Details:* ${msg}`;

    // WhatsApp API URL
    const url = `https://wa.me/${targetNum}?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
}