// controllers/slider_controller.js
import { Controller } from "@hotwired/stimulus"
import Swiper from "swiper"
import { Navigation, Pagination } from "swiper/modules" // <-- важно

// CSS
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default class extends Controller {
  static targets = ["next", "prev", "pagination"]

  connect() {
    this.swiper = new Swiper(this.element, {
      modules: [Navigation, Pagination], // <-- важно
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: this.nextTarget,
        prevEl: this.prevTarget,
      },
      pagination: {
        el: this.paginationTarget,
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 1 },
        768: { slidesPerView: 1 },
        1024: { slidesPerView: 1 },
      },
    })
  }

  disconnect() {
    this.swiper?.destroy(true, true)
  }
}
