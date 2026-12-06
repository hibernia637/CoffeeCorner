(function () {
    "use strict";
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Gallery lightbox
    var box = document.getElementById("lightbox");
    if (box) {
        var big = document.getElementById("lightbox-img");
        document.querySelectorAll(".thumb img").forEach(function (img) {
            img.parentNode.addEventListener("click", function () {
                big.src = img.src; big.alt = img.alt; box.showModal();
            });
        });
        document.getElementById("lightbox-close").addEventListener("click", function () { box.close(); });
        box.addEventListener("click", function (e) { if (e.target === box) { box.close(); } });
    }

    // Highlight today's opening hours
    var now = new Date();
    var day = now.getDay();
    document.querySelectorAll("tr[data-days]").forEach(function (row) {
        if (row.getAttribute("data-days").split(",").indexOf(String(day)) !== -1) { row.classList.add("today"); }
    });

    // Open now badge (Mon-Fri 7-19, Sat 8-18, Sun 9-16)
    var badge = document.getElementById("open-badge");
    if (badge) {
        var hours = day === 0 ? [9, 16] : day === 6 ? [8, 18] : [7, 19];
        var h = now.getHours() + now.getMinutes() / 60;
        var isOpen = h >= hours[0] && h < hours[1];
        var fmt = function (n) { return (n > 12 ? n - 12 : n) + (n >= 12 ? " pm" : " am"); };
        badge.textContent = isOpen ? "Open now until " + fmt(hours[1]) : "Closed now. Opens " + fmt(hours[0]) + " today";
        badge.classList.toggle("open", isOpen);
    }

    // Menu filters
    document.querySelectorAll(".filters").forEach(function (group) {
        var rows = document.querySelectorAll("tbody tr[data-tags]");
        group.querySelectorAll(".filter").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var f = btn.getAttribute("data-filter");
                group.querySelectorAll(".filter").forEach(function (b) {
                    b.classList.toggle("active", b === btn);
                    b.setAttribute("aria-pressed", b === btn ? "true" : "false");
                });
                rows.forEach(function (r) {
                    r.hidden = !(f === "all" || r.getAttribute("data-tags").split(" ").indexOf(f) !== -1);
                });
            });
        });
    });

    // Review slider
    var slider = document.getElementById("reviews");
    if (slider) {
        var slides = slider.querySelectorAll(".slide");
        var i = 0, timer;
        var show = function (n) {
            slides[i].classList.remove("active");
            i = (n + slides.length) % slides.length;
            slides[i].classList.add("active");
        };
        slider.querySelectorAll(".slider-btn").forEach(function (b) {
            b.addEventListener("click", function () { show(i + Number(b.getAttribute("data-dir"))); });
        });
        if (!reduce) {
            timer = setInterval(function () { show(i + 1); }, 6000);
            slider.addEventListener("mouseenter", function () { clearInterval(timer); });
        }
    }

    // Contact form confirmation
    var form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            document.getElementById("form-status").textContent =
                "Thanks " + document.getElementById("name").value + ", your message has been sent (demo).";
            form.reset();
        });
    }
})();
