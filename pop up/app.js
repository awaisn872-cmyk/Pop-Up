const popup = document.querySelector(".popup");
const submitBtn = document.querySelector(".btn");
const okBtn = document.querySelector(".button");

submitBtn.onclick = function () {
    popup.classList.add("open-popup");
};

okBtn.onclick = function () {
    popup.classList.remove("open-popup");
};
