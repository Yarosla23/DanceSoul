import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["section", "navDot"];
  static values = { currentSection: Number };

  connect() {
    this.sections = this.sectionTargets;
    this.navDots = this.navDotTargets;
    this.currentSectionValue = 0;
    this.scrolling = false;

    // Set initial section
    this.updateSection(0);

    // Handle scroll events
    window.addEventListener("wheel", this.handleScroll.bind(this), { passive: false });
    window.addEventListener("resize", this.updateSection.bind(this));
  }

  disconnect() {
    window.removeEventListener("wheel", this.handleScroll.bind(this));
    window.removeEventListener("resize", this.updateSection.bind(this));
  }

  handleScroll(event) {
    if (this.scrolling) return;
    event.preventDefault();

    const delta = event.deltaY > 0 ? 1 : -1;
    let newIndex = this.currentSectionValue + delta;

    if (newIndex >= 0 && newIndex < this.sections.length) {
      this.currentSectionValue = newIndex;
      this.scrollToSection(newIndex);
    }
  }

  navigate(event) {
    const index = parseInt(event.currentTarget.dataset.index);
    if (index !== this.currentSectionValue) {
      this.currentSectionValue = index;
      this.scrollToSection(index);
    }
  }

  scrollToSection(index) {
    this.scrolling = true;
    const section = this.sections[index];
    section.scrollIntoView({ behavior: "smooth" });

    this.updateNavDots();

    setTimeout(() => {
      this.scrolling = false;
    }, 700);
  }



  updateNavDots() {
    this.navDots.forEach((dot, index) => {
      dot.classList.toggle("bg-yellow-500", index === this.currentSectionValue);
      dot.classList.toggle("bg-gray-500", index !== this.currentSectionValue);
    });
  }

  updateSection() {
    this.sections.forEach((section) => {
      section.style.height = `${window.innerHeight}px`;
    });
    this.scrollToSection(this.currentSectionValue);
  }
}