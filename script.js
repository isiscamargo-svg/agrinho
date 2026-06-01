/**
 * ARQUITETURA DE JAVASCRIPT DINÂMICO - LANDING PAGE CONEXÃO AGRINHO
 * Foco: Modularidade, Acessibilidade Semântica e Dados Gerenciados por Objetos.
 */

// ==========================================================================
// 1. DATA STORE (Arrays de Objetos simulando banco de dados/CMS)
// ==========================================================================

const conexaoTabsData = [
    {
        id: "agrotech",
        title: "Tecnologia e Campo",
        heading: "A Inovação Digital Otimizando Safras",
        content: "Drones, sensores IoT e análise de dados gerados no polo urbano potencializam a produção familiar. O campo se moderniza e se conecta com softwares criados nas universidades das grandes cidades."
    },
    {
        id: "sustentabilidade",
        title: "Cultura Sustentável",
        heading: "Preservação Verde para o Consumo Urbano",
        content: "Práticas de manejo consciente do solo e das águas garantem que recursos vitais cheguem com qualidade às metrópoles, mitigando as mudanças climáticas de forma global."
    },
    {
        id: "mercado",
        title: "Alimentação & Logística",
        heading: "Circuitos Curtos de Comercialização",
        content: "Aproximar o produtor local das feiras urbanas diminui a emissão de carbono no transporte e garante alimentos frescos na mesa da população citadina, gerando distribuição de renda justa."
    }
];

const galeriaData = [
    {
        titulo: "Horta Urbana Escolar",
        descricao: "Alunos da cidade aprendendo técnicas de compostagem e plantio direto guiados remotamente por técnicos do campo.",
        categoria: "Educação Integrada"
    },
    {
        titulo: "Robótica no Espaço Rural",
        descricao: "Jovens agricultores desenvolvendo pequenos robôs automatizadores para irrigação de precisão.",
        categoria: "Tecnologia"
    },
    {
        titulo: "Feira Direta do Produtor",
        descricao: "Intercâmbio comercial e cultural unindo cooperativas familiares e consumidores de grandes centros.",
        categoria: "Sustentabilidade"
    }
];

const dadosData = [
    { valor: "+450", descricao: "Escolas Rurais e Urbanas integradas no ecossistema de partilha." },
    { valor: "85%", descricao: "Dos alunos relataram maior valorização do produtor de alimentos." },
    { valor: "12K", descricao: "Famílias impactadas diretamente pelas práticas cooperativas." }
];

const depoimentosData = [
    {
        texto: "O projeto me mostrou que a tecnologia que eu estudo na cidade pode mudar a vida do produtor que planta o meu café diário. Descobri um propósito real para minha profissão.",
        autor: "Mariana Souza",
        cargo: "Estudante de Engenharia de Software - Curitiba"
    },
    {
        texto: "Quando os jovens da cidade vieram conhecer nossa lavoura comunitária, percebi que nosso trabalho ancestral finalmente foi visto com o orgulho e o valor que merece.",
        autor: "Seu Jamil Diniz",
        cargo: "Produtor de Hortifrutis Orgânicos - Polo Rural"
    },
    {
        texto: "O conceito Agrinho nas salas de aula quebra muros mentais. Criamos cidadãos urbanos conscientes e fixamos o jovem no campo com dignidade tecnológica.",
        autor: "Profª Helena Ribeiro",
        cargo: "Educadora da Rede Pública"
    }
];

// ==========================================================================
// 2. INICIALIZAÇÃO E RENDERIZAÇÃO DINÂMICA
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    initAcessibilidade();
    renderTabs();
    renderGaleria();
    renderDados();
    renderDepoimentos();
    initScrollReveal();
    initFormulario();
});

// ==========================================================================
// 3. SISTEMA DE ACESSIBILIDADE (Contraste e Fonte)
// ==========================================================================
function initAcessibilidade() {
    const btnContrast = document.getElementById("btn-contrast");
    const btnFontIncrease = document.getElementById("btn-font-increase");
    const btnFontDecrease = document.getElementById("btn-font-decrease");
    
    // Controle de Contraste
    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const isContrast = document.body.classList.contains("high-contrast");
        localStorage.setItem("highContrast", isContrast);
        // Feedback visual de clique suave (microinteração)
        triggerClickFeedback(btnContrast);
    });

    // Manter preferência do usuário
    if (localStorage.getItem("highContrast") === "true") {
        document.body.classList.add("high-contrast");
    }

    // Controle de Tamanho de Fonte Fluida
    let currentSizePercent = 100;
    
    btnFontIncrease.addEventListener("click", () => {
        if (currentSizePercent < 130) {
            currentSizePercent += 10;
            document.documentElement.style.setProperty('--base-font-size', `${currentSizePercent}%`);
        }
        triggerClickFeedback(btnFontIncrease);
    });

    btnFontDecrease.addEventListener("click", () => {
        if (currentSizePercent > 85) {
            currentSizePercent -= 10;
            document.documentElement.style.setProperty('--base-font-size', `${currentSizePercent}%`);
        }
        triggerClickFeedback(btnFontDecrease);
    });
}

// Microinteração de feedback de clique
function triggerClickFeedback(element) {
    element.style.transform = "scale(0.92)";
    setTimeout(() => { element.style.transform = "scale(1)"; }, 150);
}

// ==========================================================================
// 4. RENDERS DE CONTEÚDO (Abas, Galeria, Dados)
// ==========================================================================

function renderTabs() {
    const btnList = document.querySelector(".tab-buttons-list");
    const panelsContainer = document.querySelector(".tab-panels-container");
    
    if(!btnList || !panelsContainer) return;

    conexaoTabsData.forEach((tab, index) => {
        const isSelected = index === 0;
        
        // Criar Botão da Aba
        const button = document.createElement("button");
        button.className = "tab-btn";
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", isSelected ? "true" : "false");
        button.setAttribute("aria-controls", `panel-${tab.id}`);
        button.setAttribute("id", `tab-${tab.id}`);
        button.tabIndex = isSelected ? 0 : -1;
        button.textContent = tab.title;
        
        // Evento de clique da Aba
        button.addEventListener("click", () => selectTab(tab.id));
        btnList.appendChild(button);

        // Criar Painel de Conteúdo
        const panel = document.createElement("div");
        panel.className = "tab-panel";
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("id", `panel-${tab.id}`);
        panel.setAttribute("aria-labelledby", `tab-${tab.id}`);
        if (!isSelected) panel.setAttribute("hidden", "true");

        panel.innerHTML = `
            <h3>${tab.heading}</h3>
            <p>${tab.content}</p>
        `;
        panelsContainer.appendChild(panel);
    });
}

function selectTab(id) {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        const targetId = tab.getAttribute("id").replace("tab-", "");
        if (targetId === id) {
            tab.setAttribute("aria-selected", "true");
            tab.tabIndex = 0;
            tab.focus();
        } else {
            tab.setAttribute("aria-selected", "false");
            tab.tabIndex = -1;
        }
    });

    panels.forEach(panel => {
        const targetId = panel.getAttribute("id").replace("panel-", "");
        if (targetId === id) {
            panel.removeAttribute("hidden");
        } else {
            panel.setAttribute("hidden", "true");
        }
    });
}

function renderGaleria() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    galeriaData.forEach(item => {
        const article = document.createElement("article");
        article.className = "gallery-item";
        article.innerHTML = `
            <div class="gallery-placeholder" aria-hidden="true">
                <span>[ Inspiração Escolar ]</span>
            </div>
            <div class="gallery-content">
                <h3>${item.titulo}</h3>
                <p>${item.descricao}</p>
                <span class="gallery-tag">${item.categoria}</span>
            </div>
        `;
        grid.appendChild(article);
    });
}

function renderDados() {
    const grid = document.getElementById("stats-counter-grid");
    if (!grid) return;

    dadosData.forEach(dado => {
        const div = document.createElement("div");
        div.className = "stat-box";
        div.innerHTML = `
            <span class="number">${dado.valor}</span>
            <p>${dado.descricao}</p>
        `;
        grid.appendChild(div);
    });
}

// ==========================================================================
// 5. SISTEMA DE CARROSSEL (Depoimentos Acessíveis)
// ==========================================================================
let currentSlide = 0;

function renderDepoimentos() {
    const track = document.getElementById("carousel-track");
    const indicatorsContainer = document.getElementById("carousel-indicators");
    if (!track || !indicatorsContainer) return;

    depoimentosData.forEach((dep, idx) => {
        // Slide
        const slide = document.createElement("div");
        slide.className = "testimonial-slide";
        slide.innerHTML = `
            <blockquote class="testimonial-quote">"${dep.texto}"</blockquote>
            <p class="testimonial-author">${dep.autor}</p>
            <p class="testimonial-role">${dep.cargo}</p>
        `;
        track.appendChild(slide);

        // Indicador (Bolinha)
        const dot = document.createElement("button");
        dot.className = `indicator-dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute("aria-label", `Ir para depoimento de ${dep.autor}`);
        dot.addEventListener("click", () => {
            currentSlide = idx;
            updateCarousel();
        });
        indicatorsContainer.appendChild(dot);
    });

    // Controles Avançar/Voltar
    document.getElementById("next-testimonial").addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % depoimentosData.length;
        updateCarousel();
    });

    document.getElementById("prev-testimonial").addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + depoimentosData.length) % depoimentosData.length;
        updateCarousel();
    });
}

function updateCarousel() {
    const track = document.getElementById("carousel-track");
    const dots = document.querySelectorAll(".indicator-dot");
    
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, idx) => {
        if(idx === currentSlide) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

// ==========================================================================
// 6. SCROLL REVEAL (Efeito Tecnológico e Humano Suave)
// ==========================================================================
function initScrollReveal() {
    const elementsToReveal = document.querySelectorAll(".reveal");
    
    const revealOnScroll = () => {
        for (let i = 0; i < elementsToReveal.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = elementsToReveal[i].getBoundingClientRect().top;
            let elementVisible = 100; // Distância do gatilho

            if (elementTop < windowHeight - elementVisible) {
                elementsToReveal[i].classList.add("active");
            }
        }
    };

    window.addEventListener("scroll", revealOnScroll);
    // Executa uma vez no início caso haja elementos visíveis logo no topo
    revealOnScroll();
}

// ==========================================================================
// 7. MICROINTERAÇÕES DE FORMULÁRIO (Feedback Visual e Simulação de Carga)
// ==========================================================================
function initFormulario() {
    const form = document.getElementById("cta-form");
    const feedback = document.getElementById("form-feedback");

    if(!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("user-email");
        
        // Estado de Carregamento (Loading Suave)
        feedback.className = "form-feedback loading";
        feedback.textContent = "Preparando terra e sementes...";
        form.querySelector("button").disabled = true;

        setTimeout(() => {
            // Sucesso da Ação Emocional
            feedback.className = "form-feedback success";
            feedback.textContent = `Gratidão! As conexões de transformação foram enviadas para: ${emailInput.value}. Juntos cultivaremos o amanhã.`;
            emailInput.value = "";
            form.querySelector("button").disabled = false;
        }, 1800); // Simula o tempo de rede pedagógica
    });
}