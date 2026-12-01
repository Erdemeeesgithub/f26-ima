import { Memory } from "./Memory.js";
import { randomTilt } from "./utilities.js";

export class PolaroidCard extends HTMLElement {

    connectedCallback() {
        const place = this.getAttribute("place");
        const photo = this.getAttribute("photo");
        const story = this.getAttribute("story");

        this.memory = new Memory(place, story);

        const button = document.createElement("button");
        button.className = "card";
        button.style.rotate = randomTilt() + "deg";

        const front = document.createElement("div");
        front.className = "front";

        const img = document.createElement("img");
        img.src = photo;
        img.alt = place;

        const caption = document.createElement("p");
        caption.textContent = place;

        front.append(img, caption);

        const back = document.createElement("div");
        back.className = "back";

        const storyText = document.createElement("p");
        storyText.setAttribute("aria-live", "polite");

        const count = document.createElement("small");

        back.append(storyText, count);
        button.append(front, back);

        button.addEventListener("click", () => {
            button.classList.toggle("flipped");

            if (button.classList.contains("flipped")) {
                storyText.textContent = this.memory.open();
                count.textContent = this.memory.countText();
            }
        });

        this.replaceChildren(button);
    }
}

customElements.define("polaroid-card", PolaroidCard);