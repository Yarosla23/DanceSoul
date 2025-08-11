import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["item"];

  connect() {
    this.itemTargets.forEach(item => {
      const button = item.querySelector(".faq-summary");
      const content = item.querySelector(".faq-content");

      button.addEventListener("click", () => {
        const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

        if (isOpen) {
          this.closeItem(item);
        } else {
          this.closeAll();
          this.openItem(item);
        }
      });
    });
  }

  openItem(item) {
    const content = item.querySelector(".faq-content");
    const button = item.querySelector(".faq-summary");

    content.style.maxHeight = content.scrollHeight + "px";
    button.classList.add("open");
  }

  closeItem(item) {
    const content = item.querySelector(".faq-content");
    const button = item.querySelector(".faq-summary");

    content.style.maxHeight = "0";
    button.classList.remove("open");
  }

  closeAll() {
    this.itemTargets.forEach(item => {
      this.closeItem(item);
    });
  }
}
