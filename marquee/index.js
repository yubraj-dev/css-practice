const marqueeTracks = document.querySelectorAll(".marquee-track");
const inputimageaddress = document.querySelector("#imageinput");
const button = document.querySelector("button");

button.addEventListener("click", (e) => {
  e.preventDefault();

  const imageUrl = inputimageaddress.value.trim();
  if (!imageUrl) return;

  const wrapper = document.createElement("div");
  wrapper.classList.add("marquee-items");

  const img = document.createElement("img");
  img.src = imageUrl;
  img.alt = "Marquee image";

  wrapper.appendChild(img);

  marqueeTracks.forEach((track) => {
    track.appendChild(wrapper.cloneNode(true));
  });

  inputimageaddress.value = ""; // optional: clear input after add
});
