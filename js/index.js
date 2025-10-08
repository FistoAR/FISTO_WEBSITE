// Events Slider Logic
document.addEventListener("DOMContentLoaded", function () {
  let currentSlideIndex = 0;
  const slides = document.querySelectorAll(".e-event-slide");
  const paginationDots = document.querySelectorAll(".e-pagination-dot");
  const prevBtn = document.querySelector(".e-prev-btn");
  const nextBtn = document.querySelector(".e-next-btn");

  function showSlide(index) {
    slides.forEach((slide) => {
      slide.classList.remove("e-active");
    });

    paginationDots.forEach((dot) => {
      dot.classList.remove("e-active");
    });

    if (slides[index]) {
      slides[index].classList.add("e-active");
    }

    if (paginationDots[index]) {
      paginationDots[index].classList.add("e-active");
    }

    currentSlideIndex = index;
  }

  function nextSlide() {
    const nextIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(nextIndex);
  }

  function prevSlide() {
    const prevIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide);
  }

  paginationDots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  // Video play functionality
  document
    .querySelectorAll(".e-play-button, .e-view-video-btn")
    .forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const slide = this.closest(".e-event-slide");
        const img = slide.querySelector(".e-event-media");
        const video = slide.querySelector(".e-event-video");
        const playButton = slide.querySelector(".e-play-button");

        if (img && video && playButton) {
          img.style.display = "none";
          video.style.display = "block";
          playButton.classList.add("e-hidden");
          video.play();
        }
      });
    });

  // Reset video when slide changes
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "class"
      ) {
        const slide = mutation.target;
        if (!slide.classList.contains("e-active")) {
          const img = slide.querySelector(".e-event-media");
          const video = slide.querySelector(".e-event-video");
          const playButton = slide.querySelector(".e-play-button");

          if (img && video && playButton) {
            video.pause();
            video.currentTime = 0;
            video.style.display = "none";
            img.style.display = "block";
            playButton.classList.remove("e-hidden");
          }
        }
      }
    });
  });

  slides.forEach((slide) => {
    observer.observe(slide, { attributes: true });
  });
});


document.addEventListener("DOMContentLoaded", function () {
  // Get all elements with class "client-single"
  var clientSingles = document.querySelectorAll(".client-single");

  clientSingles.forEach(function (client) {
    client.addEventListener("click", function (event) {
      event.preventDefault();

      var isActive = client.classList.contains("active");

      // Find parent with class "testi-wrap"
      var parent = client.closest(".testi-wrap");

      if (!isActive) {
        var activeBlock = parent.querySelector(".client-single.active");

        var currentPos = client.getAttribute("data-position");
        var newPos = activeBlock.getAttribute("data-position");

        // Update the currently active block
        activeBlock.classList.remove("active", newPos);
        activeBlock.classList.add("inactive", currentPos);
        activeBlock.setAttribute("data-position", currentPos);

        // Update the clicked block
        client.classList.add("active");
        client.classList.remove("inactive", currentPos);
        client.classList.add(newPos);
        client.setAttribute("data-position", newPos);
      }
    });
  });
});
