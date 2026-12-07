(function () {
  var grid = document.getElementById("gallery-grid");
  var status = document.getElementById("gallery-status");
  var dialog = document.getElementById("photo-lightbox");
  if (!grid || !status || !dialog || typeof dialog.showModal !== "function") return;

  var lightboxImage = document.getElementById("lightbox-image");
  var caption = document.getElementById("lightbox-caption");
  var closeButton = document.getElementById("photo-close");
  var previousButton = document.getElementById("photo-previous");
  var nextButton = document.getElementById("photo-next");
  var photos = [];
  var activeIndex = -1;

  function showPhoto(index) {
    if (!photos.length) return;
    activeIndex = (index + photos.length) % photos.length;
    var photo = photos[activeIndex];
    lightboxImage.src = photo.url;
    lightboxImage.alt = photo.alt;
    lightboxImage.hidden = false;
    caption.textContent = photo.alt;
  }

  function openPhoto(index) {
    showPhoto(index);
    dialog.showModal();
    closeButton.focus();
  }

  function showMissingImage(image, button) {
    image.hidden = true;
    button.classList.add("is-missing");
    var message = document.createElement("span");
    message.className = "all-photos-missing";
    message.textContent = "This photograph is temporarily unavailable.";
    button.appendChild(message);
  }

  function renderGallery(items) {
    photos = items;
    if (!photos.length) {
      status.textContent = "No photographs are available just yet.";
      return;
    }

    status.textContent = "";
    photos.forEach(function (photo, index) {
      var entry = document.createElement("li");
      var button = document.createElement("button");
      var image = document.createElement("img");

      entry.className = "all-photos-entry";
      button.className = "all-photos-button";
      button.type = "button";
      button.setAttribute("aria-label", "View photograph: " + photo.alt);
      image.src = photo.url;
      image.alt = photo.alt;
      image.width = 960;
      image.height = 720;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", function () {
        showMissingImage(image, button);
      }, { once: true });

      button.appendChild(image);
      button.addEventListener("click", function () {
        if (!image.naturalWidth) return;
        openPhoto(index);
      });
      entry.appendChild(button);
      grid.appendChild(entry);
    });
  }

  fetch("gallery-catalog.json", { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Gallery catalogue request failed: " + response.status);
      return response.json();
    })
    .then(function (items) {
      if (!Array.isArray(items)) throw new Error("Gallery catalogue must be a JSON array.");
      renderGallery(items);
    })
    .catch(function (error) {
      status.textContent = "Photographs could not be loaded. Please try again later.";
      console.error(error);
    });

  closeButton.addEventListener("click", function () { dialog.close(); });
  previousButton.addEventListener("click", function () { showPhoto(activeIndex - 1); });
  nextButton.addEventListener("click", function () { showPhoto(activeIndex + 1); });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    }
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
    lightboxImage.hidden = true;
    caption.textContent = "";
  });
})();
