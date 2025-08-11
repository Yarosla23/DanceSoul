// app/javascript/controllers/nav_scroll_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["link"]
  static values = { offset: Number, default: 100 }

  connect() {
    this.currentSection = null
    this.sections = this.getSections()
    this.setupScrollListener()
  }

  disconnect() {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener)
    }
  }

  setupScrollListener() {
    this.scrollListener = this.handleScroll.bind(this)
    window.addEventListener('scroll', this.scrollListener, { passive: true })
    
    // Инициализируем активное состояние
    this.updateActiveSection()
  }

  getSections() {
    const sectionIds = this.linkTargets.map(link => {
      const href = link.getAttribute('href')
      return href.startsWith('#') ? href.substring(1) : null
    }).filter(Boolean)

    return sectionIds.map(id => {
      const element = document.getElementById(id)
      return element ? { id, element } : null
    }).filter(Boolean)
  }

  handleScroll() {
    requestAnimationFrame(() => {
      this.updateActiveSection()
    })
  }

  updateActiveSection() {
    const scrollPosition = window.scrollY + this.offsetValue
    let activeSection = null

    // Находим текущий раздел
    for (let i = this.sections.length - 1; i >= 0; i--) {
      const section = this.sections[i]
      if (section.element.offsetTop <= scrollPosition) {
        activeSection = section.id
        break
      }
    }

    if (!activeSection && this.sections.length > 0) {
      activeSection = this.sections[0].id
    }

    if (activeSection !== this.currentSection) {
      this.currentSection = activeSection
      this.updateActiveLinks()
    }
  }

  updateActiveLinks() {
    this.linkTargets.forEach(link => {
      const href = link.getAttribute('href')
      const sectionId = href.startsWith('#') ? href.substring(1) : null
      
      if (sectionId === this.currentSection) {
        link.classList.add('active')
      } else {
        link.classList.remove('active')
      }
    })
  }

  scrollToSection(event) {
    event.preventDefault()
    const href = event.currentTarget.getAttribute('href')
    
    if (href.startsWith('#')) {
      const targetId = href.substring(1)
      const targetElement = document.getElementById(targetId)
      
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - this.offsetValue
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        })
      }
    }
  }
} 