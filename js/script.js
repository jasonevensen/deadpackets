// Typewriter Effect
const typeText = "Your personal, self-hosted network.";
const subtitle = document.querySelector(".subtitle");
let i = 0;

function typeWriter() {
        if (i < typeText.length) {
        subtitle.textContent += typeText.charAt(i);
        i++;
        setTimeout(typeWriter, 45);
}
}

subtitle.textContent = "";
typeWriter();
