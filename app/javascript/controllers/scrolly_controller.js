import { Controller } from "@hotwired/stimulus"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default class extends Controller {
  connect() {
    console.log("Local scrolly controller connected!")

    const scrolly = document.querySelector("#scrolly")
    const content = document.querySelector("#smooth-content-inner")
    const images = content.querySelectorAll("img")

    // Быстрый setter для skewY
    let skewSetter = gsap.quickTo(images, "skewY", { duration: 0.3 })
    let clamp = gsap.utils.clamp(-20, 20)

    // Высота контента для имитации скролла
    const contentHeight = content.offsetHeight
    const viewportHeight = scrolly.offsetHeight
    const maxScroll = contentHeight - viewportHeight

    // состояние скролла
    let scrollPos = 0
    let targetPos = 0

    // слушаем колесо мыши
    scrolly.addEventListener("wheel", e => {
      targetPos += e.deltaY
      targetPos = Math.max(0, Math.min(maxScroll, targetPos))
    })

    // плавная анимация
    gsap.ticker.add(() => {
      scrollPos += (targetPos - scrollPos) * 0.1
      content.style.transform = `translateY(${-scrollPos}px)`

      const velocity = (targetPos - scrollPos) / viewportHeight * 100
      skewSetter(clamp(velocity))
    })
  }
}
