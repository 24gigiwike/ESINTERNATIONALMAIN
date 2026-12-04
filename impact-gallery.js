window.ES_IMPACT_GALLERY = [
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791012673/gall1.jpg",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791039679/file_00000000d1748210aa62f8321fd656da.png",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791163025/gall3.png",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791012669/gall4.jpg",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791164315/file_000000009d14720c94cccd9c7b6371e4.png",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791012669/gall6.jpg",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791012668/gall7.jpg",
    alt: "Photograph from an ES International programme"
  },
  {
    src: "https://res.cloudinary.com/ytqwaayr/image/upload/f_auto,q_auto,w_480/v1791012669/gall9.jpg",
    alt: "Photograph from an ES International programme"
  }
];

(function () {
  var photos = window.ES_IMPACT_GALLERY || [];
  var grid = document.getElementById("impact-gallery-grid");
  var dialog = document.getElementById("impact-lightbox");
  if (!grid || !dialog || typeof dialog.showModal !== "function") return;

  var preview = dialog.querySelector("img");
  var close = dialog.querySelector(".impact-lightbox-close");

  photos.forEach(function (photo) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    var image = document.createElement("img");
    var alt = photo.alt || "ES International impact photograph";

    item.className = "impact-gallery-entry";
    link.className = "impact-gallery-item";
    link.href = photo.src;
    link.setAttribute("aria-label", "View larger photograph: " + alt);
    image.src = photo.src;
    image.alt = alt;
    image.width = 480;
    image.height = 320;
    image.loading = "lazy";
    image.decoding = "async";
    link.appendChild(image);
    item.appendChild(link);
    grid.appendChild(item);

    link.addEventListener("click", function (event) {
      event.preventDefault();
      preview.src = photo.src;
      preview.alt = alt;
      preview.hidden = false;
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    preview.removeAttribute("src");
    preview.alt = "";
    preview.hidden = true;
  });
})();