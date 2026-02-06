const PASSWORD = "nkosowan123";
const AUTH_KEY = "nkosowan-auth";
const STORAGE_KEY = "nkosowan-artworks";

let data = [];
let filter = "all";

const $ = id => document.getElementById(id);

/* AUTH */
$("admin-login-btn").onclick = () => {
  if ($("admin-password").value === PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, "true");
    $("login-section").style.display = "none";
    $("upload-form").classList.remove("hidden");
  }
};

$("admin-logout-btn").onclick = () => {
  sessionStorage.removeItem(AUTH_KEY);
  location.reload();
};

/* IMAGE COMPRESSION */
function compressImage(file, cb) {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    const max = 900;
    let w = img.width, h = img.height;

    if (w > h && w > max) { h *= max / w; w = max; }
    else if (h > max) { w *= max / h; h = max; }

    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
    cb(canvas.toDataURL("image/jpeg", 0.7));
  };
  img.src = URL.createObjectURL(file);
}

$("upload-zone").onclick = () => $("artwork-image").click();

$("artwork-image").onchange = e => {
  compressImage(e.target.files[0], img => {
    $("preview-img").src = img;
    $("preview-img").hidden = false;
  });
};

/* SAVE ART */
$("upload-form").onsubmit = e => {
  e.preventDefault();

  data.push({
    id: Date.now(),
    title: $("artwork-title").value,
    price: $("artwork-price").value,
    category: $("artwork-category").value,
    description: $("artwork-description").value,
    image: $("preview-img").src
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  render();
  e.target.reset();
};

function setFilter(f) { filter = f; render(); }

function render() {
  const grid = $("gallery-grid");
  grid.innerHTML = "";

  const items = filter === "all" ? data : data.filter(i => i.category === filter);

  $("empty-gallery").style.display = items.length ? "none" : "block";

  items.forEach(item => {
    grid.innerHTML += `
      <div class="gallery-item">
        <img src="${item.image}" onclick="openImage('${item.image}')">
        <h3>${item.title}</h3>
        <p>KSh ${item.price}</p>
        <a class="whatsapp-btn"
           href="https://wa.me/254795073302?text=Hi,%20I%20want%20${encodeURIComponent(item.title)}%20(KSh%20${item.price})"
           target="_blank">Order via WhatsApp</a>
      </div>
    `;
  });
}

/* MODAL */
function openImage(src) {
  $("modal-image").src = src;
  $("image-modal").classList.add("active");
}

$("image-modal").onclick = () => $("image-modal").classList.remove("active");

/* INIT */
data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
render();