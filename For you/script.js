const moveRandom = document.querySelector("#move-random");

function moveRandomE(elm) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

if (moveRandom) {
    moveRandom.addEventListener("mouseenter", function (e) {
        moveRandomE(e.target);
    });
}