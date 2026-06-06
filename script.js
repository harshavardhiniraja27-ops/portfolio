function sendMessage() {
    const name = document.getElementById("name").value;
    const result = document.getElementById("result");

    if (name === "") {
        result.innerHTML = "Please enter your name.";
        result.style.color = "red";
        return;
    }

    result.innerHTML = `Thank you, ${name}! Your message has been received.`;
    result.style.color = "green";
}
const hiddenElements =
    document.querySelectorAll('.hidden');

window.addEventListener('scroll', () => {

    hiddenElements.forEach(el => {

        const rect =
            el.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {
            el.classList.add('show');
        }

    });

});