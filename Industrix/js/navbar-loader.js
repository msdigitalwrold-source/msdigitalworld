(function () {
    "use strict";

    var placeholders = document.querySelectorAll("[data-shared-navbar]");
    if (!placeholders.length) {
        console.error("Shared navbar placeholder is missing.");
        return;
    }

    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    var initialHeight = window.matchMedia("(min-width: 992px)").matches ? 121 : 75;
    var frames = [];

    placeholders.forEach(function (placeholder) {
        var frame = document.createElement("iframe");
        frame.src = "navbar.html?page=" + encodeURIComponent(currentPage);
        frame.title = "Hotel Sai Swastik navigation";
        frame.setAttribute("scrolling", "no");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = initialHeight + "px";
        frame.style.border = "0";
        frame.addEventListener("error", function () {
            console.error("Unable to load navbar.html.");
            var errorMessage = document.createElement("p");
            errorMessage.textContent = "Navigation could not be loaded. Please refresh the page.";
            errorMessage.setAttribute("role", "alert");
            frame.replaceWith(errorMessage);
        });

        frames.push(frame);
        placeholder.replaceWith(frame);
    });

    window.addEventListener("message", function (event) {
        if (!event.data || event.data.type !== "hotel-navbar-height"
            || typeof event.data.height !== "number" || event.data.height <= 0) {
            return;
        }

        frames.forEach(function (frame) {
            if (event.source === frame.contentWindow) {
                frame.style.height = event.data.height + "px";
            }
        });
    });
}());
