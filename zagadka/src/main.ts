import "./style.css";
import img from "./img.jpg";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="card">
    <input id="password-input" placeholder="" />
    <button id="submit-btn" type="button">Submit</button>
  </div>
`;

const input = document.getElementById("password-input") as HTMLInputElement;
const button = document.getElementById("submit-btn") as HTMLButtonElement;

button.addEventListener("click", () => {
  if (input.value.toLowerCase() === "najgłupszy dziwoląg") {
    input.style.display = "none";
    button.style.display = "none";
    const logoImg = document.createElement("img");
    logoImg.src = img;
    logoImg.alt = "";
    logoImg.className = "logo vanilla";
    document.querySelector("#app")?.appendChild(logoImg);
  } else {
    input.value = "";
    input.placeholder = "";
  }
});
