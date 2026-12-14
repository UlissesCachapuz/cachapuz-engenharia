const servicesData = {
  sistemas: {
    tag: "Desenvolvimento Sob Medida",
    title: "Sistemas Web Sob Medida",
    description:
      "Projetamos aplicações completas adaptadas às regras reais do seu negócio, substituindo controles fragmentados por uma plataforma centralizada, rápida e escalável.",
    deliverables: [
      "Levantamento funcional e modelagem de banco de dados",
      "Interface web responsiva e intuitiva para operação diária",
      "Controle de perfis de acesso e trilhas de auditoria",
      "Ambiente em nuvem configurado com rotina de backup"
    ],
    format: "Escopo fechado ou ciclos contínuos",
    timeline: "4 a 12 semanas"
  },
  apis: {
    tag: "Conectividade & Dados",
    title: "Arquitetura & Integração de APIs",
    description:
      "Integramos sistemas internos e plataformas externas de forma segura e resiliente, eliminando retrabalho manual e inconsistências entre bases de dados.",
    deliverables: [
      "Desenvolvimento de APIs RESTful documentadas",
      "Integração com ERPs, CRMs, meios de pagamento e serviços fiscais",
      "Tratamento de falhas, filas e retentativas automáticas",
      "Monitoramento de logs e métricas de disponibilidade"
    ],
    format: "Projeto sob demanda",
    timeline: "2 a 6 semanas"
  },
  modernizacao: {
    tag: "Evolução Arquitetural",
    title: "Modernização de Sistemas Legados",
    description:
      "Atualizamos sistemas antigos, lentos ou difíceis de manter por meio de migração planejada, preservando os dados históricos e a continuidade da operação.",
    deliverables: [
      "Diagnóstico técnico de gargalos e dívidas técnicas",
      "Plano de migração gradual sem parada operacional",
      "Refatoração modular e melhoria de tempo de resposta",
      "Documentação arquitetural para futuras equipes"
    ],
    format: "Diagnóstico + Execução faseada",
    timeline: "4 a 10 semanas"
  },
  seguranca: {
    tag: "Confiabilidade & Escala",
    title: "Segurança, Autenticação & Performance",
    description:
      "Blindamos aplicações críticas contra vulnerabilidades comuns e otimizamos banco de dados e servidores para suportar crescimento de acessos com estabilidade.",
    deliverables: [
      "Implementação de autenticação segura e controle granular de permissões",
      "Revisão de vulnerabilidades e proteção de dados sensíveis",
      "Otimização de consultas, índices e camadas de cache",
      "Testes de carga e ajustes de infraestrutura"
    ],
    format: "Auditoria ou implementação pontual",
    timeline: "2 a 5 semanas"
  },
  automacao: {
    tag: "Eficiência Operacional",
    title: "Automação de Processos Críticos",
    description:
      "Transformamos rotinas repetitivas, conciliações e geração de relatórios em fluxos automatizados que rodam com previsibilidade e rastreabilidade.",
    deliverables: [
      "Mapeamento do fluxo operacional atual",
      "Robôs e rotinas agendadas de processamento e integração",
      "Alertas automáticos de exceções e relatórios gerenciais",
      "Painel de acompanhamento das execuções"
    ],
    format: "Projeto fechado",
    timeline: "2 a 6 semanas"
  },
  consultoria: {
    tag: "Apoio Estratégico",
    title: "Consultoria & Evolução Contínua",
    description:
      "Apoio técnico sênior para tomada de decisão arquitetural, revisão de código, escolha de fornecedores e evolução contínua do seu ecossistema digital.",
    deliverables: [
      "Sessões periódicas de arquitetura e revisão técnica",
      "Parecer sobre viabilidade, custos de nuvem e escalabilidade",
      "Acompanhamento de entregas e padrões de qualidade",
      "Suporte técnico prioritário para demandas evolutivas"
    ],
    format: "Horas mensais ou demanda pontual",
    timeline: "Contínuo"
  }
};

// Ano automático no rodapé
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Modal de detalhes do serviço
const modal = document.getElementById("serviceModal");
const modalClose = document.getElementById("modalClose");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalDeliverables = document.getElementById("modalDeliverables");
const modalFormat = document.getElementById("modalFormat");
const modalTimeline = document.getElementById("modalTimeline");
const modalCtaBtn = document.getElementById("modalCtaBtn");
const servicoSelect = document.getElementById("servicoSelect");

let currentSelectedServiceTitle = "";

function openServiceModal(serviceKey) {
  const data = servicesData[serviceKey];
  if (!data) return;

  currentSelectedServiceTitle = data.title;
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;
  modalFormat.textContent = data.format;
  modalTimeline.textContent = data.timeline;

  modalDeliverables.innerHTML = "";
  data.deliverables.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalDeliverables.appendChild(li);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeServiceModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    openServiceModal(card.dataset.service);
  });
});

modalClose.addEventListener("click", closeServiceModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeServiceModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeServiceModal();
  }
});

modalCtaBtn.addEventListener("click", () => {
  if (currentSelectedServiceTitle) {
    servicoSelect.value = currentSelectedServiceTitle;
  }
  closeServiceModal();
  document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
});

// Validação e feedback do formulário
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    formFeedback.textContent = "Por favor, preencha os campos obrigatórios (*).";
    formFeedback.className = "form-feedback error";
    return;
  }

 // Envio real do formulário via Web3Forms
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    formFeedback.textContent = "Por favor, preencha os campos obrigatórios (*).";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = "Enviando solicitação...";
  formFeedback.className = "form-feedback";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const result = await response.json();

    if (result.success) {
      formFeedback.textContent = `Obrigado, ${nome}! Sua solicitação foi enviada com sucesso. Retornaremos em até 1 dia útil.`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    } else {
      formFeedback.textContent = "Não foi possível enviar no momento. Tente novamente.";
      formFeedback.className = "form-feedback error";
    }
  } catch (error) {
    formFeedback.textContent = "Erro de conexão ao enviar. Verifique sua internet e tente novamente.";
    formFeedback.className = "form-feedback error";
  }
});
});