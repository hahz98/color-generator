const container = document.getElementById("colors");
const message = document.getElementById("message");

function hexToRgb(hex) {
    hex = hex.replace("#", "");

    return {
        r: parseInt(hex.substring(0, 2), 16),
        g: parseInt(hex.substring(2, 4), 16),
        b: parseInt(hex.substring(4, 6), 16)
    };
}

function rgbToHex(r, g, b) {

    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));

    return "#" +
        [r, g, b]
        .map(v => v.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
}

function generatePalette() {

    const input = document.getElementById("baseColor").value.trim();
    const count = parseInt(document.getElementById("colorCount").value);

    container.innerHTML = "";
    message.style.color = "#d32f2f";
    message.textContent = "";

    // التحقق من الحقل الفارغ
    if (input === "") {
        message.textContent = "يرجى إدخال لون بصيغة HEX.";
        return;
    }

    // التحقق من صحة اللون
    if (!/^#[0-9A-Fa-f]{6}$/.test(input)) {
        message.textContent = "اللون غير صحيح. مثال: #3498DB";
        return;
    }

    const rgb = hexToRgb(input);

    // توليد درجات أفتح وأغمق
    const start = -((count - 1) / 2);

    for (let i = 0; i < count; i++) {

        const factor = (start + i) * 30;

        const color = rgbToHex(
            rgb.r + factor,
            rgb.g + factor,
            rgb.b + factor
        );

        const box = document.createElement("div");

        box.className = "color-box";
        box.style.background = color;
        box.innerHTML = `<span>${color}</span>`;

        box.addEventListener("click", () => {

            navigator.clipboard.writeText(color);

            message.style.color = "green";
            message.textContent = `تم نسخ اللون ${color}`;

            setTimeout(() => {
                message.textContent = "";
                message.style.color = "#d32f2f";
            }, 1500);

        });

        container.appendChild(box);
    }

}

// دعم زر Enter
document.getElementById("baseColor").addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        generatePalette();
    }

});