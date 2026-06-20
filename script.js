document.addEventListener("DOMContentLoaded", () => {
    // Get all screens
    const screen1 = document.getElementById("screen1");
    const screen2 = document.getElementById("screen2");
    const screen3 = document.getElementById("screen3");
    const mainContent = document.getElementById("mainContent");

    // Screen 1 to Screen 2
    document.getElementById("btnWhat").addEventListener("click", () => {
        screen1.classList.remove("active");
        screen2.classList.add("active");
    });

    // Screen 2 to Screen 3 (The "Yes" path)
    document.getElementById("btnYes").addEventListener("click", () => {
        screen2.classList.remove("active");
        screen3.classList.add("active");
    });

    // The playful "No" button logic
    const btnNo = document.getElementById("btnNo");
    btnNo.addEventListener("click", () => {
        btnNo.textContent = "Please say yes 🥺";
        btnNo.style.backgroundColor = "#ff758f";
        btnNo.style.color = "white";
    });

    // Screen 3 to Main Content
    document.getElementById("btnReady").addEventListener("click", () => {
        screen3.classList.remove("active");
        mainContent.classList.add("active");
        // Scroll to top just in case
        window.scrollTo(0, 0); 
    });

    // Letter Button Logic
    const openLetterBtn = document.getElementById("openLetterBtn");
    const letter = document.getElementById("letterContent");

    openLetterBtn.addEventListener("click", () => {
        if (letter.style.display === "block") {
            letter.style.display = "none";
            openLetterBtn.textContent = "Read the Letter 🎀";
        } else {
            letter.style.display = "block";
            openLetterBtn.textContent = "Close Letter 🙈";
        }
    });
});