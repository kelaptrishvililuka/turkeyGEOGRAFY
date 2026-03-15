// scroll progress bar
window.onscroll = function () {

    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrolled = (winScroll / height) * 100;

    document.getElementById("progressBar").style.width = scrolled + "%";

};


// scroll to top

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

        let inc = target / 100;

        if (count < target) {

            counter.innerText = Math.ceil(count + inc);

            setTimeout(update, 20);

        } else {

            counter.innerText = target;

        }

    };

    update();

});



// search

document.getElementById("searchInput").addEventListener("keyup", function () {

    let filter = this.value.toLowerCase();

    document.querySelectorAll(".box").forEach(box => {

        box.style.display =
            box.innerText.toLowerCase().includes(filter)
                ? "block" : "none";

    });

});



// dark mode

document.getElementById("themeBtn").onclick = function () {

    document.body.classList.toggle("dark");

};