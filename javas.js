function toggleTheme() {
    document.body.classList.toggle("dark");
}

function toggleDetails() {
    let details = document.getElementById("details");

    if (details.style.display === "none") {
        details.style.display = "block";
    } else {
        details.style.display = "none";
    }
}