// scroll progress bar

window.onscroll = function () {

    let winScroll = document.documentElement.scrollTop;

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