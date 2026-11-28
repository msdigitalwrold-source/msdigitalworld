(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();

    document.querySelectorAll(".room-image-carousel, .service-image-carousel").forEach(function (carousel) {
        new bootstrap.Carousel(carousel, {
            interval: false,
            touch: true
        });
    });
    
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            }
        }
    });


    // Newsletter two-step submission
    var newsletterPhone = document.getElementById("newsletterPhone");
    var newsletterOpenModal = document.getElementById("newsletterOpenModal");
    var newsletterDetailsModal = document.getElementById("newsletterDetailsModal");
    var newsletterDetailsForm = document.getElementById("newsletterDetailsForm");
    var newsletterModalPhone = document.getElementById("newsletterModalPhone");
    var newsletterStatus = document.getElementById("newsletterStatus");
    var newsletterModalStatus = document.getElementById("newsletterModalStatus");

    if (newsletterPhone && newsletterOpenModal && newsletterDetailsModal) {
        var detailsModal = new bootstrap.Modal(newsletterDetailsModal);

        newsletterOpenModal.addEventListener("click", function () {
            var phone = newsletterPhone.value.replace(/\D/g, "");
            newsletterStatus.textContent = "";

            if (phone.length < 10 || phone.length > 15) {
                newsletterStatus.className = "mt-3 text-danger fw-bold";
                newsletterStatus.textContent = "Please enter a valid phone number.";
                newsletterPhone.focus();
                return;
            }

            newsletterModalPhone.value = newsletterPhone.value.trim();
            newsletterModalStatus.textContent = "";
            detailsModal.show();
        });

        newsletterPhone.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                newsletterOpenModal.click();
            }
        });

        newsletterDetailsForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!newsletterDetailsForm.checkValidity()) {
                newsletterDetailsForm.classList.add("was-validated");
                newsletterModalStatus.textContent = "Please complete all required fields correctly.";
                return;
            }

            detailsModal.hide();
            newsletterStatus.className = "mt-3 text-success fw-bold";
            newsletterStatus.textContent = "Thank you! Your details have been submitted successfully.";
            newsletterDetailsForm.reset();
            newsletterPhone.value = "";
        });
    }

    // Instagram Live Feed Auto-Updater (keeps custom 4-cards design)
    var BEHOLD_FEED_ID = ""; // Paste your free Behold Feed ID here to auto-fetch live Instagram posts
    if (BEHOLD_FEED_ID && BEHOLD_FEED_ID.trim() !== "") {
        fetch("https://feeds.behold.so/" + BEHOLD_FEED_ID)
            .then(function (res) { return res.json(); })
            .then(function (posts) {
                if (Array.isArray(posts) && posts.length > 0) {
                    for (var i = 0; i < 4 && i < posts.length; i++) {
                        var post = posts[i];
                        var imgEl = document.getElementById("insta-img-" + i);
                        var linkEls = document.querySelectorAll(".insta-link-" + i);
                        var captionEl = document.getElementById("insta-caption-" + i);
                        var timeEl = document.getElementById("insta-time-" + i);

                        var media = post.mediaUrl || post.thumbnailUrl || (post.sizes && post.sizes.medium && post.sizes.medium.mediaUrl);
                        if (imgEl && media) {
                            imgEl.src = media;
                        }
                        if (linkEls && linkEls.length > 0 && post.permalink) {
                            for (var j = 0; j < linkEls.length; j++) {
                                linkEls[j].href = post.permalink;
                            }
                        }
                        if (captionEl && post.caption) {
                            captionEl.textContent = post.caption;
                        }
                        if (timeEl && post.timestamp) {
                            var postDate = new Date(post.timestamp);
                            timeEl.innerHTML = '<i class="far fa-clock me-1"></i> ' + postDate.toLocaleDateString();
                        }
                    }
                }
            })
            .catch(function (e) {
                console.log("Instagram feed fallback active.");
            });
    }

    // About Gallery Lightbox Popup & Slider
    function initGalleryLightbox() {
        var galleryGrid = document.querySelector(".about-gallery-grid");
        var lightbox = document.getElementById("galleryLightbox");
        var lightboxImg = document.getElementById("galleryLightboxImg");
        var lightboxCaption = document.getElementById("galleryLightboxCaption");
        var lightboxClose = document.querySelector(".gallery-lightbox-close");
        var lightboxOverlay = document.querySelector(".gallery-lightbox-overlay");
        var lightboxPrev = document.querySelector(".gallery-lightbox-prev");
        var lightboxNext = document.querySelector(".gallery-lightbox-next");

        if (!galleryGrid || !lightbox || !lightboxImg) return;

        var galleryCards = Array.from(galleryGrid.querySelectorAll(".gallery-card"));
        var galleryImages = [];

        galleryCards.forEach(function (card, index) {
            var img = card.querySelector("img");
            if (img) {
                galleryImages.push({
                    src: img.getAttribute("src"),
                    alt: img.getAttribute("alt") || ("Photo " + (index + 1))
                });
            }
        });

        var currentIndex = 0;

        function openLightbox(index) {
            if (index < 0 || index >= galleryImages.length) return;
            currentIndex = index;
            updateLightbox();
            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        }

        function closeLightbox() {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }

        function updateLightbox() {
            if (galleryImages.length === 0) return;
            var current = galleryImages[currentIndex];
            lightboxImg.style.opacity = "0.2";
            lightboxImg.style.transform = "scale(0.96)";
            
            lightboxImg.src = current.src;
            lightboxImg.alt = current.alt;

            setTimeout(function () {
                lightboxImg.style.opacity = "1";
                lightboxImg.style.transform = "scale(1)";
            }, 60);
        }

        function showNext() {
            currentIndex = (currentIndex + 1) % galleryImages.length;
            updateLightbox();
        }

        function showPrev() {
            currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
            updateLightbox();
        }

        // Event delegation: clicking on card, image, or zoom icon opens immediately
        galleryGrid.addEventListener("click", function (e) {
            var card = e.target.closest(".gallery-card");
            if (card) {
                var index = galleryCards.indexOf(card);
                if (index !== -1) {
                    openLightbox(index);
                }
            }
        });

        if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
        if (lightboxOverlay) lightboxOverlay.addEventListener("click", closeLightbox);
        if (lightboxNext) lightboxNext.addEventListener("click", function (e) {
            e.stopPropagation();
            showNext();
        });
        if (lightboxPrev) lightboxPrev.addEventListener("click", function (e) {
            e.stopPropagation();
            showPrev();
        });

        document.addEventListener("keydown", function (e) {
            if (!lightbox.classList.contains("active")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        });

        // Touch swipe support for mobile
        var touchStartX = 0;
        var touchEndX = 0;
        lightbox.addEventListener("touchstart", function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        lightbox.addEventListener("touchend", function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 40) {
                if (diff > 0) showNext();
                else showPrev();
            }
        }, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initGalleryLightbox);
    } else {
        initGalleryLightbox();
    }
    
})(jQuery);

