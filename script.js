document.getElementById("colorBtn").onclick = function () {
    document.body.style.backgroundColor = "lightblue";
};

document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.className);
};

window.onload = function () {
    document.body.className = localStorage.getItem("theme");
};