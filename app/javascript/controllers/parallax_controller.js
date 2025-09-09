import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["video", "content"]

  connect() {
    // текущее положение параллакса
    this.videoY = 0
    this.contentY = 0

    // желаемое положение (scrollTop)
    this.targetVideoY = 0
    this.targetContentY = 0

    this.handleScroll = this.handleScroll.bind(this)
    this.animate = this.animate.bind(this)

    window.addEventListener("scroll", this.handleScroll)
    requestAnimationFrame(this.animate)
  }

  disconnect() {
    window.removeEventListener("scroll", this.handleScroll)
  }

  handleScroll() {
    const scrollTop = window.pageYOffset

    this.targetVideoY = scrollTop * 0.40
  }

  animate() {
    this.videoY += (this.targetVideoY - this.videoY) * 0.1

    this.videoTarget.style.transform = `translateY(${this.videoY}px) scale(1.1)`

    requestAnimationFrame(this.animate)
  }
}
