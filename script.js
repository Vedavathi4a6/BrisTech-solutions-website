// ===============================
// Counter Animation
// ===============================
function animateCounter(element) {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000
  const step = target / (duration / 16)
  let current = 0

  const updateCounter = () => {
    current += step
    if (current < target) {
      element.textContent = Math.floor(current)
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target
    }
  }

  updateCounter()
}

// ===============================
// Intersection Observer for Animations
// ===============================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Counter animation
      if (entry.target.classList.contains("stat-number") || entry.target.classList.contains("stat-number-large")) {
        animateCounter(entry.target)
        observer.unobserve(entry.target)
      }

      if (
        entry.target.classList.contains("service-card") ||
        entry.target.classList.contains("feature-card") ||
        entry.target.classList.contains("testimonial-card") ||
        entry.target.classList.contains("job-card") ||
        entry.target.classList.contains("detailed-service-card")
      ) {
        setTimeout(() => {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }, 50)
      }
    }
  })
}, observerOptions)

// ===============================
// Initialize Observers
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  // Observe stat numbers
  const statNumbers = document.querySelectorAll(".stat-number, .stat-number-large")
  statNumbers.forEach((stat) => observer.observe(stat))

  // Observe cards for animation
  const cards = document.querySelectorAll(
    ".service-card, .feature-card, .testimonial-card, .job-card, .detailed-service-card",
  )
  cards.forEach((card) => observer.observe(card))

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      if (href !== "#") {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      }
    })
  })

  // Navbar background on scroll
  const navbar = document.querySelector(".navbar")
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)"
    } else {
      navbar.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)"
    }
  })

  // Form submission (placeholder)
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("Thank you for your message! We will get back to you soon.")
      contactForm.reset()
    })
  }

  // Add hover effect to industry tags
  const industryTags = document.querySelectorAll(".industry-tag")
  industryTags.forEach((tag) => {
    tag.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
    })
    tag.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

 

  // Add stagger animation to service cards
  const serviceCards = document.querySelectorAll(".service-card, .detailed-service-card")
  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`
  })
})

// ===============================
// Page Load Animation
// ===============================
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)
})

// ===============================
// Active Navigation Link
// ===============================
const currentPage = window.location.pathname.split("/").pop() || "index.html"
const navLinks = document.querySelectorAll(".nav-link")

navLinks.forEach((link) => {
  const href = link.getAttribute("href")
  link.classList.remove("active")

  if (href === currentPage || (currentPage === "" && href === "index.html")) {
    link.classList.add("active")
  }
})
