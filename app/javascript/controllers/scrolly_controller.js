import { Controller } from "@hotwired/stimulus"
import { gsap } from "gsap"

export default class extends Controller {
  connect() {
    console.log("Local scrolly controller connected!")

    const scrolly = this.element
    const content = scrolly.querySelector("#smooth-content-inner")
    const images = content.querySelectorAll("img")

    let skewSetter = gsap.quickTo(images, "skewY", { duration: 0.3 })
    let clamp = gsap.utils.clamp(-20, 20)

    const contentHeight = content.offsetHeight
    const viewportHeight = scrolly.offsetHeight
    const maxScroll = contentHeight - viewportHeight

    let scrollPos = 0
    let targetPos = 0
    let locked = false // фиксируем внимание на блоке

    // слушаем колесо мыши
    scrolly.addEventListener("wheel", e => {
      if (!locked) {
        // при первом входе блокируем скролл страницы
        locked = true
        document.body.style.overflow = "hidden"
      }

      // наша логика скролла
      targetPos += e.deltaY
      targetPos = Math.max(0, Math.min(maxScroll, targetPos))

      // если дошли до конца -> отпускаем скролл страницы
      if (targetPos === 0 && e.deltaY < 0) {
        releaseScroll()
      }
      if (targetPos === maxScroll && e.deltaY > 0) {
        releaseScroll()
      }

      // блокируем браузерный скролл пока внутри
      if (locked) e.preventDefault()
    }, { passive: false })

    // плавная анимация
    gsap.ticker.add(() => {
      scrollPos += (targetPos - scrollPos) * 0.1
      content.style.transform = `translateY(${-scrollPos}px)`

      const velocity = (targetPos - scrollPos) / viewportHeight * 100
      skewSetter(clamp(velocity))
    })

    function releaseScroll() {
      locked = false
      document.body.style.overflow = "" // возвращаем нормальный скролл
    }
  }
}
