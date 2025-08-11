// app/javascript/controllers/mobile_nav_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["menu", "button"]

  connect() {
    this.isOpen = false
    this.closeMenu()
    
    // Добавляем обработчики событий
    document.addEventListener('click', this.clickOutside.bind(this))
    document.addEventListener('keydown', this.handleKeydown.bind(this))
  }

  toggle() {
    if (this.isOpen) {
      this.closeMenu()
    } else {
      this.openMenu()
    }
  }

  openMenu() {
    this.isOpen = true
    this.menuTarget.classList.add("active")
    this.buttonTarget.classList.add("active")
    document.body.style.overflow = "hidden" // Блокируем скролл
  }

  closeMenu() {
    this.isOpen = false
    this.menuTarget.classList.remove("active")
    this.buttonTarget.classList.remove("active")
    document.body.style.overflow = "" // Возвращаем скролл
  }

  // Закрываем меню при клике на ссылку
  closeMenuOnLinkClick() {
    this.closeMenu()
  }

  // Закрываем меню при клике вне его
  clickOutside(event) {
    if (this.isOpen && !this.element.contains(event.target)) {
      this.closeMenu()
    }
  }

  // Закрываем меню при нажатии Escape
  handleKeydown(event) {
    if (event.key === "Escape" && this.isOpen) {
      this.closeMenu()
    }
  }

  disconnect() {
    document.body.style.overflow = ""
    document.removeEventListener('click', this.clickOutside.bind(this))
    document.removeEventListener('keydown', this.handleKeydown.bind(this))
  }
}
