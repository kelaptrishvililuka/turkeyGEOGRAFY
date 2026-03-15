// ვიზიტორის მისალმება
let hour = new Date().getHours();

if (hour < 12) {
    alert("დილა მშვიდობისა! კეთილი იყოს თქვენი მობრძანება თურქეთის გეოგრაფიის გვერდზე.");
}
else if (hour < 18) {
    alert("კარგი დღე! გაეცანით თურქეთის გეოგრაფიულ უპირატესობებს.");
}
else {
    alert("საღამო მშვიდობისა! საინტერესო ინფორმაციას გისურვებთ.");
}



// Scroll to top ღილაკი
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

};

topBtn.onclick = function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};



// Scroll animation
let boxes = document.querySelectorAll(".box");

function reveal() {

    boxes.forEach(box => {

        let windowHeight = window.innerHeight;
        let elementTop = box.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }

    });

}

window.addEventListener("scroll", reveal);



// ტექსტის ძებნა
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let filter = searchInput.value.toLowerCase();
    let sections = document.querySelectorAll(".box");

    sections.forEach(section => {

        let text = section.innerText.toLowerCase();

        if (text.includes(filter)) {
            section.style.display = "block";
        }
        else {
            section.style.display = "none";
        }

    });

});



// Dark / Light რეჟიმი
let themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {

    document.body.classList.toggle("dark");

};



// თარიღის ჩვენება
let date = document.getElementById("date");

let today = new Date();

date.innerText =
    "დღევანდელი თარიღი: " +
    today.getDate() + "." +
    (today.getMonth() + 1) + "." +
    today.getFullYear();