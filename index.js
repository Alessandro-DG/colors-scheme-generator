const baseUrl = "https://www.thecolorapi.com"

getColorScheme();

document.addEventListener("click", (event) => {
    if(event.target.dataset.hex) {
        writeClipboardText(event.target.dataset.hex)
    }
})

document.addEventListener("submit", (event) => {
    event.preventDefault();

    getColorScheme();
})

async function writeClipboardText(text) {
    try {
        await navigator.clipboard.writeText(text);
        document.getElementById("toast").classList.remove("hidden");
        setTimeout(() => {
            document.getElementById("toast").classList.add("hidden");
        }, 2000);
    } catch (error) {
        console.error(error.message);
    }
}

function getColorScheme() {
    const color = document.getElementById("color").value.replace('#', '');
    const mode = document.getElementById("mode").value;
    const endPoint = `/scheme?hex=${color}&mode=${mode}`
    const url = baseUrl + endPoint

    fetch(url)
        .then(res => res.json())
        .then(data => {
            let html = ''
            data.colors.forEach(color => {
                html += `
                    <div class="color-box">
                        <div style="background-color:${color.hex.value}; height:100%" data-hex="${color.hex.value}"></div>
                        <p class="color-name" data-hex="${color.hex.value}">${color.hex.value}</p>
                    </div>
                `
            })
            document.getElementById('color-schema-section').innerHTML = html
        })
}