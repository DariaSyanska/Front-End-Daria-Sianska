function showPopup(message = "Замовлення квитків доступне!") {
    const popup = document.getElementById("popup");
    const popupMessage = document.getElementById("popup-message");

    if (message === 'buy-ticket') {
        message = "Вибери концерт у списку нижче 🎶";
    }

    popupMessage.textContent = message;
    popup.classList.add("active");
}

function closePopup() {
    const popup = document.getElementById("popup");
    popup.classList.remove("active");
}

window.addEventListener("click", function(event) {
    const popup = document.getElementById("popup");
    if (event.target === popup) {
        closePopup();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form form");
    const heroBtn = document.querySelector(".btn-yellow");

    if (heroBtn) {
        heroBtn.addEventListener("click", () => {
            showPopup("Вибери концерт у списку нижче 🎶");
        });
    }

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                showPopup("Будь ласка, заповніть усі поля!");
                return;
            }

            showPopup(`Дякуємо, ${name}! Ваше повідомлення відправлено.`);
            
            form.reset();
        });
    }
});