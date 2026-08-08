const container = document.querySelector(".container");
const github = async () => {
  const response = await fetch("https://api.github.com/users");
  const data = await response.json();
  for (let user of data) {
    const box = document.createElement("div");
    box.classList.add("user");
    const image = document.createElement("img");
    image.src = user.avatar_url;
    const userName = document.createElement("h2");
    userName.textContent = user.login;

    const visitProfile = document.createElement("a");
    visitProfile.href = user.html_url;
    visitProfile.textContent = "Visit Profile";
    visitProfile.target = "_blank";

    box.append(image, userName, visitProfile);
    container.append(box);
  }
};
github().catch((error) => console.log("Error", error));
