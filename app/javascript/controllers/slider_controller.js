// controllers/slider_controller.js
import { Controller } from "@hotwired/stimulus"
import Swiper from "swiper"
import { Navigation, Pagination } from "swiper/modules"

// CSS
import "swiper/css"
import "swiper/css/navigation"

export default class extends Controller {
  static targets = ["next", "prev"]

  connect() {
    this.swiper = new Swiper(this.element, {
      modules: [Navigation, Pagination],
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      autoHeight: false,
      navigation: {
        nextEl: this.nextTarget,
        prevEl: this.prevTarget,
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
