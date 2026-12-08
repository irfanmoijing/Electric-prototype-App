const bulb = document.getElementById("bulb");
const statusText = document.getElementById("statusText");
const toggleBtn = document.getElementById("toggleBtn");

let meiLaka = false;

toggleBtn.addEventListener("click", () => {
    meiLaka = !meiLaka;
    if (meiLaka) {
        bulb.classList.remove("off");
        bulb.classList.add("on");
        statusText.innerText = "Mei Lak-a (on) ";
    } else {
        bulb.classList.remove("on");
        bulb.classList.add("off");
        statusText.innerText = "Mei Lakte (off)";
    }
})