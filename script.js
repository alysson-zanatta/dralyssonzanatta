/* ------------------------------------------------------------------
   Dr. Alysson Zanatta, Comportamento Dinâmico (SPA)
   ------------------------------------------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  // --- SISTEMA DE NAVEGAÇÃO DE PÁGINA ÚNICA (SPA) ---
  const screens = document.querySelectorAll("main.screen");
  const navLinks = document.querySelectorAll(".nav-link");
  const brandLogo = document.querySelector(".nav-brand");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.querySelector(".nav-links");

  function navigateTo(screenId) {
    // Fechar menu mobile se estiver aberto
    if (navToggle && navLinksContainer) {
      navToggle.classList.remove("is-active");
      navLinksContainer.classList.remove("is-open");
    }

    // 1. Ocultar todas as telas
    screens.forEach(screen => {
      screen.classList.remove("is-active", "fade-in");
    });

    // 2. Encontrar e ativar a tela alvo
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) {
      targetScreen.classList.add("is-active");
      // Pequeno timeout para permitir o reflow e engajar a animação do CSS
      setTimeout(() => {
        targetScreen.classList.add("fade-in");
      }, 50);
    }

    // 3. Atualizar estados ativos na barra de navegação
    navLinks.forEach(link => {
      const href = link.getAttribute("data-target");
      if (href === screenId) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });

    // Rolar de volta para o topo da página com suavidade
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Event Listeners para a barra de navegação
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("data-target");
      if (target) {
        e.preventDefault();
        navigateTo(target);
      } else {
        // Fechar menu mobile para links externos
        if (navToggle && navLinksContainer) {
          navToggle.classList.remove("is-active");
          navLinksContainer.classList.remove("is-open");
        }
      }
    });
  });

  // Toggle do menu hambúrguer para mobile
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", (e) => {
      e.preventDefault();
      navToggle.classList.toggle("is-active");
      navLinksContainer.classList.toggle("is-open");
    });
  }

  // Logotipo leva para a Home
  if (brandLogo) {
    brandLogo.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home");
    });
  }

  // --- TRIGGERS E LINKS DE ATALHOS INTERNOS ---
  document.body.addEventListener("click", (e) => {
    // Botão / link com ação de navegação dinâmica [data-nav]
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      const target = navTrigger.getAttribute("data-nav");
      navigateTo(target);
    }
  });

  // --- WHATSAPP PRESETS ---
  const wpNumber = "5561999225258";
  const wpDefaultMsg = encodeURIComponent("Olá! Gostaria de agendar uma consulta de avaliação com o Dr. Alysson Zanatta.");
  const wpLinks = document.querySelectorAll(".btn-whatsapp-action");

  wpLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${wpNumber}?text=${wpDefaultMsg}`, "_blank");
    });
  });

  // --- INTERATIVIDADE DO FORMULÁRIO ---
  const contactForm = document.getElementById("az-contact-form");
  const consentCheck = document.getElementById("consent-check");

  if (consentCheck) {
    consentCheck.addEventListener("click", () => {
      consentCheck.classList.toggle("checked");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Pegar os valores dos inputs
      const name = contactForm.querySelector('input[type="text"]').value.trim();
      const whatsapp = contactForm.querySelector('input[placeholder*="WhatsApp"]').value.trim();
      const email = contactForm.querySelector('input[type="email"]').value.trim();

      // Validação básica
      if (!name || !whatsapp) {
        alert("Por favor, preencha pelo menos o seu nome e seu número de WhatsApp.");
        return;
      }

      // Desabilitar o botão e simular o envio
      const submitBtn = contactForm.querySelector("button");
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Enviando solicitação...</span>`;

      setTimeout(() => {
        // Exibir caixa de sucesso
        const successBox = document.createElement("p");
        successBox.className = "form-success";
        successBox.innerText = `Obrigado, ${name}! Sua solicitação foi enviada. A secretaria do Dr. Alysson entrará em contato pelo WhatsApp ${whatsapp} em breve.`;

        // Remover sucesso anterior se houver
        const existingSuccess = contactForm.querySelector(".form-success");
        if (existingSuccess) {
          existingSuccess.remove();
        }

        contactForm.appendChild(successBox);

        // Resetar o formulário
        contactForm.reset();
        if (consentCheck) consentCheck.classList.add("checked");
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Solicitação enviada</span>`;
      }, 1500);
    });
  }

  // --- FAQ ACCORDION (Apenas garante funcionamento em navegadores antigos) ---
  const faqSummaries = document.querySelectorAll(".faq-item summary");
  faqSummaries.forEach(summary => {
    summary.addEventListener("click", (e) => {
      // Se quiser fechar os outros quando um abrir:
      const details = summary.parentElement;
      if (!details.hasAttribute("open")) {
        const allFaqItems = document.querySelectorAll(".faq-item");
        allFaqItems.forEach(item => {
          if (item !== details) {
            item.removeAttribute("open");
          }
        });
      }
    });
  });

  // --- ATIVAÇÃO INICIAL ---
  navigateTo("home");
});
