const noOption = document.getElementById("noOption");
const yesBtn = document.getElementById("yesBtn");
const poll = document.querySelector(".poll");

noOption.addEventListener("mouseenter", () => {
    const maxX = poll.clientWidth - noOption.offsetWidth;
    const maxY = poll.clientHeight - noOption.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noOption.style.transform = "none";
    noOption.style.left = `${x}px`;
    noOption.style.top = `${y}px`;
});

yesBtn.addEventListener("click", () => {
    window.location.href = "celebrate.html";
});
