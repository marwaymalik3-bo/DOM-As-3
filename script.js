
const img = document.getElementById("myImage");
const srcValue = img.getAttribute("src");
console.log("Image Source:", srcValue);

const changeImg = document.getElementById("changeImg");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function () {
    changeImg.setAttribute("src", "New folder/download (1).jpg");
});



const nameInput = document.getElementById("nameInput");
nameInput.setAttribute("placeholder", "Enter your name");



const disabledInput = document.getElementById("disabledInput");
const enableBtn = document.getElementById("enableBtn");

enableBtn.addEventListener("click", function () {
    disabledInput.removeAttribute("disabled");
});



const para = document.getElementById("myPara");
console.log("Has class attribute:", para.hasAttribute("class"));


const link = document.getElementById("myLink");
const linkBtn = document.getElementById("linkBtn");

linkBtn.addEventListener("click", function () {
    link.setAttribute("href", "https://youtube.com");
});
