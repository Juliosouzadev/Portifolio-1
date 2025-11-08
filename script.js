const themeToggle = document.getElementById("themeToggle")
const themeIcon = document.getElementById("themeIcon")
const html = document.documentElement

const savedTheme = localStorage.getItem("theme") || "light"
html.setAttribute("data-theme", savedTheme)
updateThemeIcon(savedTheme)

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme")
  const newTheme = currentTheme === "light" ? "dark" : "light"

  html.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)
})

function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.src = "lua.png"
    themeIcon.alt = "Modo escuro"
  } else {
    themeIcon.src = "sol.png"
    themeIcon.alt = "Modo claro"
  }
}

const modal = document.getElementById("contactModal")
const contactBtn = document.getElementById("contatoBtn")
const closeModal = document.getElementById("closeModal")
const contactForm = document.getElementById("contactForm")

contactBtn.addEventListener("click", () => {
  modal.classList.add("active")
  loadFormData()
})

closeModal.addEventListener("click", () => {
  modal.classList.remove("active")
})

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active")
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active")
  }
})

const phoneInput = document.getElementById("phone")

phoneInput.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "")

  if (value.length > 11) {
    value = value.slice(0, 11)
  }

  if (value.length > 6) {
    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`
  } else if (value.length > 2) {
    value = `(${value.slice(0, 2)}) ${value.slice(2)}`
  } else if (value.length > 0) {
    value = `(${value}`
  }

  e.target.value = value
})

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value,
    timestamp: new Date().toISOString(),
  }

  const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
  contacts.push(formData)
  localStorage.setItem("contacts", JSON.stringify(contacts))

  localStorage.setItem("lastContact", JSON.stringify(formData))

  alert("Mensagem enviada com sucesso!")
  modal.classList.remove("active")
  contactForm.reset()
})

const mainContactForm = document.getElementById("mainContactForm")

mainContactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = {
    name: document.getElementById("mainName").value,
    email: document.getElementById("mainEmail").value,
    message: document.getElementById("mainMessage").value,
    timestamp: new Date().toISOString(),
  }

  const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
  contacts.push(formData)
  localStorage.setItem("contacts", JSON.stringify(contacts))

  alert("Mensagem enviada com sucesso!")
  mainContactForm.reset()
})

function loadFormData() {
  const lastContact = localStorage.getItem("lastContact")
  if (lastContact) {
    const data = JSON.parse(lastContact)
    document.getElementById("name").value = data.name || ""
    document.getElementById("email").value = data.email || ""
    document.getElementById("phone").value = data.phone || ""
  }
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
