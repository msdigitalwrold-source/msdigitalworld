(function () {
    "use strict";

    var placeholders = document.querySelectorAll("[data-shared-footer]");
    if (!placeholders.length) {
        console.error("Shared footer placeholder is missing.");
        return;
    }

    var frames = [];
    placeholders.forEach(function (placeholder) {
        var frame = document.createElement("iframe");
        frame.src = "footer.html";
        frame.title = "Hotel Sai Swastik footer";
        frame.setAttribute("scrolling", "no");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = "500px";
        frame.style.border = "0";
        frame.addEventListener("error", function () {
            console.error("Unable to load footer.html.");
            var errorMessage = document.createElement("p");
            errorMessage.textContent = "Footer could not be loaded. Please refresh the page.";
            errorMessage.setAttribute("role", "alert");
            frame.replaceWith(errorMessage);
        });

        frames.push(frame);
        placeholder.replaceWith(frame);
    });

    window.addEventListener("message", function (event) {
        if (!event.data || event.data.type !== "hotel-footer-height"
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
