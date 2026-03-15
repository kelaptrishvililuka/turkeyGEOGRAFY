// scroll progress bar

window.onscroll = function () {

    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrolled = (winScroll / height) * 100;

    document.getElementById("progressBar").style.width = scrolled + "%";

};



// accordion

let acc = document.querySelectorAll(".accordionBtn");

acc.forEach(btn => {

    btn.onclick = function () {

        let content = this.nextElementSibling;

        content.style.display =

            content.style.display === "block" ? "none" : "block";

    };

});



// counter animation

let counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    let update = () => {

        let target = +counter.getAttribute("data-target");

        let count = +counter.innerText;

        let inc = target / 120;

        if (count < target) {

            counter.innerText = Math.ceil(count + inc);

            setTimeout(update, 20);

        } else {

            counter.innerText = target;

        }

    };

    update();

});



let boxes = document.querySelectorAll(".box");

window.addEventListener("scroll", () => {

    let trigger = window.innerHeight * 0.85;

    boxes.forEach(box => {

        let top = box.getBoundingClientRect().top;

        if (top < trigger) {

            box.classList.add("show");

        }

    });

});




let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};




let themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.onclick = function () {

        document.body.classList.toggle("dark");

    };

}




document.querySelectorAll("button").forEach(btn => {

    btn.addEventListener("click", function (e) {

        let circle = document.createElement("span");

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => circle.remove(), 500);

    });

});