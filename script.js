// Dados do site
const siteData = {
    "hero": {
        "title": "MALVADÃO JET TRIP",
        "subtitle": "A vida é melhor sobre as águas!",
        "background": "#0b2a3a"
    },
    "services": [
        {
            "id": "jetski",
            "title": "Locação de Jetski",
            "description": "Passeio emocionante sobre as águas",
            "details": "Passeio individual ou em casal, duração aproximada 30 min. Experiência única de liberdade no mar com instrutores qualificados.",
            "icon": "fas fa-water"
        },
        {
            "id": "lancha",
            "title": "Passeio de Lancha",
            "description": "Roteiros exclusivos",
            "details": "Passeios em lancha com roteiros turísticos e praias paradisíacas, duração aproximada 1h. Conheça as belezas de Ubatuba pelo mar.",
            "icon": "fas fa-ship"
        },
        {
            "id": "combo",
            "title": "Combo Jetski + Lancha",
            "description": "Melhor dos dois mundos",
            "details": "Combine Jetski + Lancha para uma experiência completa, duração aproximada 1h30. Aventura e conforto em um único pacote.",
            "icon": "fas fa-star"
        }
    ],
    "gallery": [
        {
            "type": "image",
            "src": "#",
            "alt": "Cliente curtindo passeio de jetski"
        },
        {
            "type": "image", 
            "src": "#",
            "alt": "Passeio em grupo"
        },
        {
            "type": "image",
            "src": "#",
            "alt": "Lancha Malvadão Jet Trip"
        },
        {
            "type": "image",
            "src": "#",
            "alt": "Por do sol no mar"
        }
    ],
    "testimonials": [
        {
            "name": "João Silva",
            "text": "Experiência incrível! Equipe muito profissional e atenciosa. Superou todas as expectativas!",
            "photo": "J"
        },
        {
            "name": "Maria Santos",
            "text": "Voltarei com certeza! O passeio de lancha foi maravilhoso, as praias são paradisíacas.",
            "photo": "M"
        },
        {
            "name": "Carlos Oliveira",
            "text": "Melhor passeio de Ubatuba! Jetski em perfeito estado e instrutores muito qualificados.",
            "photo": "C"
        },
        {
            "name": "Ana Costa",
            "text": "Atendimento excepcional! Fizemos aniversário de casamento e foi perfeito. Recomendo!",
            "photo": "A"
        }
    ],
    "raffles": [
        {
            "title": "Sorteio de Passeio",
            "description": "Participe e ganhe um passeio gratuito"
        }
    ],
    "faq": [
        {
            "q": "Qual a idade mínima para pilotar?",
            "a": "É necessário ter 18 anos completos para pilotar o jetski. Menores de idade podem participar como passageiros acompanhados dos responsáveis."
        },
        {
            "q": "Preciso de habilitação?",
            "a": "Não é necessário carteira de habilitação, mas é obrigatório apresentar documento com foto e ter mais de 18 anos para pilotar."
        },
        {
            "q": "Como funciona o pagamento?",
            "a": "O pagamento é realizado no local, aceitamos dinheiro, PIX ou cartão de crédito/débito."
        },
        {
            "q": "E em caso de mau tempo?",
            "a": "Em caso de condições climáticas adversas, o passeio pode ser reagendado ou o valor integralmente reembolsado."
        },
        {
            "q": "Preciso levar algo específico?",
            "a": "Recomendamos protetor solar, toalha e roupa de banho. Fornecemos colete salva-vidas obrigatório."
        },
        {
            "q": "Quantas pessoas cabem no jetski?",
            "a": "Nossos jetskis comportam até 2 pessoas (piloto + passageiro) com segurança e conforto."
        }
    ]
};

// Inicialização do site
document.addEventListener('DOMContentLoaded', function() {
    // Carregar serviços
    loadServices();
    
    // Carregar galeria
    loadGallery();
    
    // Carregar depoimentos
    loadTestimonials();
    
    // Carregar FAQ
    loadFAQ();
    
    // Configurar formulário
    setupBookingForm();
    
    // Configurar menu mobile
    setupMobileMenu();
    
    // Configurar animações
    setupAnimations();
    
    // Configurar header scroll
    setupHeaderScroll();
});

// Carregar serviços
function loadServices() {
    const container = document.getElementById('services-container');
    if (!container) return;
    
    container.innerHTML = siteData.services.map(service => `
        <div class="service-card animate-fade-up" data-service="${service.id}">
            <i class="${service.icon}"></i>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <div class="service-more">
                <small>Clique para mais detalhes</small>
            </div>
        </div>
    `).join('');
    
    // Adicionar event listeners
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service');
            const service = siteData.services.find(s => s.id === serviceId);
            if (service) {
                openServiceModal(service);
            }
        });
    });
}

// Abrir modal de serviço
function openServiceModal(service) {
    const modal = document.getElementById('service-modal');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="service-modal-content">
            <i class="${service.icon}"></i>
            <h2>${service.title}</h2>
            <p class="service-description">${service.description}</p>
            <div class="service-details">
                <h4>Detalhes do Passeio:</h4>
                <p>${service.details}</p>
            </div>
            <div class="service-actions">
                <a href="#agendar" class="btn-primary" onclick="closeServiceModal()">
                    <i class="fas fa-calendar-check"></i> Agendar Este Passeio
                </a>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Fechar modal ao clicar no X
    document.querySelector('.close-modal').onclick = closeServiceModal;
    
    // Fechar modal ao clicar fora
    modal.onclick = function(e) {
        if (e.target === modal) {
            closeServiceModal();
        }
    };
}

function closeServiceModal() {
    document.getElementById('service-modal').style.display = 'none';
}

// REMOVE ESTA FUNÇÃO COMPLETAMENTE
function loadGallery() {
    // todo esse código apaga
}

// E REMOVE ESTA LINHA também:
loadGallery(); // ← apaga essa chamada
// Carregar depoimentos
function loadTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;
    
    container.innerHTML = siteData.testimonials.map((testimonial, index) => `
        <div class="testimonial-card animate-fade-up" style="animation-delay: ${index * 0.1}s">
            <div class="testimonial-text">
                "${testimonial.text}"
            </div>
            <div class="testimonial-author">
                <div class="author-avatar">
                    ${testimonial.photo}
                </div>
                <div class="author-info">
                    <h4>${testimonial.name}</h4>
                    <p>Cliente Malvadão Jet Trip</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Carregar FAQ
function loadFAQ() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    
    container.innerHTML = siteData.faq.map((item, index) => `
        <div class="faq-item animate-fade-up" style="animation-delay: ${index * 0.1}s">
            <button class="faq-question">
                ${item.q}
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="faq-answer">
                <p>${item.a}</p>
            </div>
        </div>
    `).join('');
    
    // Configurar toggle do FAQ
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = this.classList.contains('active');
            
            // Fechar todas as outras
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Abrir esta se não estiver ativa
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Configurar formulário de reserva
function setupBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar termos
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            alert('Por favor, aceite os termos de responsabilidade para continuar.');
            return;
        }
        
        // Coletar dados do formulário
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Formatar mensagem para WhatsApp
        const message = `Olá! Gostaria de reservar um passeio na Malvadão Jet Trip:
        
*Dados da Reserva:*
Nome: ${data.name}
Telefone: ${data.phone}
Email: ${data.email || 'Não informado'}
Idade: ${data.age} anos
Serviço: ${data.service}
Data: ${data.date}
Hora: ${data.time}
Pessoas: ${data.people}
Pagamento: ${data.payment}
${data.observations ? `Observações: ${data.observations}` : ''}

Por favor, confirme a disponibilidade!`;
        
        // Codificar mensagem para URL
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/5511930954405?text=${encodedMessage}`;
        
        // Abrir WhatsApp
        window.open(whatsappUrl, '_blank');
    });
}

// Configurar menu mobile
function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.nav-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.classList.remove('active');
            });
        });
    }
}

// Configurar animações
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos com animação
    document.querySelectorAll('.animate-fade-up, .animate-fade-left, .animate-fade-right').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Configurar header scroll
function setupHeaderScroll() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Função utilitária para rolar suavemente
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
// Configurar formulário de reserva
function setupBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar termos
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            alert('Por favor, aceite os termos de responsabilidade para continuar.');
            return;
        }
        
        // Coletar dados do formulário
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Formatar mensagem PRONTA para enviar no WhatsApp
        const message = `✅ *NOVA RESERVA - MALVADÃO JET TRIP*

👤 *Dados Pessoais:*
• Nome: ${data.name}
• Telefone: ${data.phone}
• Email: ${data.email || 'Não informado'}
• Idade: ${data.idade} anos
• Documento: ${data.document || 'Não informado'}

🎯 *Detalhes da Reserva:*
• Serviço: ${data.service}
• Data: ${data.date}
• Hora: ${data.time}
• Nº de Pessoas: ${data.people}
• Pagamento: ${data.payment}

📝 ${data.observations ? `Observações: ${data.observations}` : 'Sem observações'}

📍 *Localização:*
Praia do Perequê Mirim, Ubatuba-SP

_*Termos aceitos: ✓ Li e aceito os termos de responsabilidade*_`;
        
        // Codificar mensagem para URL
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/5511930954405?text=${encodedMessage}`;
        
        // Abrir WhatsApp com mensagem PRONTA
        window.open(whatsappUrl, '_blank');
    });
}

function setupBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            alert('Por favor, aceite os termos de responsabilidade.');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Mensagem formatada
        const message = `✅ *NOVA RESERVA - MALVADÃO JET TRIP*

👤 *Dados Pessoais:*
• Nome: ${data.name}
• Telefone: ${data.phone}
• Email: ${data.email || 'Não informado'}
• Idade: ${data.idade} anos
• Documento: ${data.document || 'Não informado'}

🎯 *Detalhes da Reserva:*
• Serviço: ${data.service}
• Data: ${data.date}
• Hora: ${data.time}
• Nº de Pessoas: ${data.people}
• Pagamento: ${data.payment}

${data.observations ? `📝 *Observações:* ${data.observations}` : ''}

📍 *Localização:* Praia do Perequê Mirim, Ubatuba-SP

_*Termos aceitos*_`;
        
        // URL do WhatsApp com mensagem pré-preenchida
        const whatsappUrl = `https://api.whatsapp.com/send?phone=5511930954405&text=${encodeURIComponent(message)}`;
        
        // Abrir WhatsApp com mensagem PRONTA
        window.open(whatsappUrl, '_blank');
    });
}