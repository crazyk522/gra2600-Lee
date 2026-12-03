// Load a shared HTML file into an element on the page.
function loadInclude(id, url) {
    const target = document.getElementById(id);
    if (!target) return;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(url + " returned " + response.status);
            }
            return response.text();
        })
.then(html => {
    target.innerHTML = html;

    // Change the header title on the forecast page only
    if (id === "site-header" &&
        window.location.pathname.includes("forecast")) {

        const logo = target.querySelector(".logo");

        if (logo) {
            logo.textContent = "Weather Forecast";
        }
    }
})
        .catch(error => {
            console.error("Include failed:", error);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    loadInclude("site-header", "/header.html");
    loadInclude("site-footer", "/footer.html");
});