// Configuration d'EmailJS avec les paramètres du fichier de configuration
(function() {
    // Vérifier si la configuration est disponible
    if (typeof portfolioConfig === 'undefined') {
        console.error('La configuration du portfolio n\'est pas chargée');
        return;
    }

    // Initialiser EmailJS avec la clé publique
    (function() {
        emailjs.init({
            publicKey: portfolioConfig.contact.emailService.publicKey,
            blockHeadless: true,
            blockList: {
                '\w+@email\.ya$': 'gmail'
            },
            limitRate: {
                throttle: 5000 // 5 secondes entre les envois
            }
        });
    })();
    
    // Configuration d'EmailJS
    window.emailConfig = {
        serviceId: portfolioConfig.contact.emailService.serviceId,
        templateId: portfolioConfig.contact.emailService.templateId,
        userId: portfolioConfig.contact.emailService.publicKey
    };
    
    // Initialisation d'EmailJS avec la clé publique
    emailjs.init(window.emailConfig.userId);
    console.log('EmailJS initialized successfully with template:', window.emailConfig.templateId);
})();

// Fonctionnalité de changement de thème
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Vérifier la préférence de thème sauvegardée ou utiliser le thème clair par défaut
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Ajouter une classe d'animation
        document.body.style.transition = 'all 0.3s ease';
        
        // Afficher une notification
        showNotification(`Thème ${newTheme === 'dark' ? 'sombre' : 'clair'} activé`, 'info');
    });
}

// Défilement fluide pour les liens de navigation
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser le changement de thème
    initThemeToggle();
    // Navigation smooth scroll
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetText = this.textContent.toLowerCase();
            let targetSection = null;
            
            // Trouver la section correspondante
            sections.forEach(section => {
                if (targetText === 'compétences' && section.classList.contains('skills-section')) {
                    targetSection = section;
                } else if (targetText === 'projets' && section.classList.contains('projects-section')) {
                    targetSection = section;
                } else if (targetText === 'expérience' && section.classList.contains('exp-section')) {
                    targetSection = section;
                }
            });
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Défilement fluide pour le bouton de contact
    const contactBtns = document.querySelectorAll('.btn-primary, .nav .btn-primary');
    contactBtns.forEach(btn => {
        if (btn.textContent.includes('contacter') || btn.textContent.includes('Me contacter')) {
            btn.addEventListener('click', function() {
                const contactSection = document.querySelector('.contact-section');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    });
    
    // Défilement fluide pour les boutons de projets
    const projectsBtns = document.querySelectorAll('.btn-primary');
    projectsBtns.forEach(btn => {
        if (btn.textContent.includes('projets')) {
            btn.addEventListener('click', function() {
                const projectsSection = document.querySelector('.projects-section');
                if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    });
    
    // Lien GitHub
    const githubBtns = document.querySelectorAll('.btn-outline');
    githubBtns.forEach(btn => {
        if (btn.textContent.includes('GitHub')) {
            btn.addEventListener('click', function() {
                window.open('https://github.com', '_blank');
            });
        }
    });
    
    // Liens sociaux
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const iconName = this.getAttribute('icon');
            let url = '';
            
            switch(iconName) {
                case 'lucide:github':
                    url = 'https://github.com';
                    break;
                case 'lucide:twitter':
                    url = 'https://twitter.com';
                    break;
                case 'lucide:linkedin':
                    url = 'https://linkedin.com';
                    break;
            }
            
            if (url) {
                window.open(url, '_blank');
            }
        });
    });
    
    // Soumission du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            };
            
            // Validation simple
            if (!data.name || !data.email || !data.message) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            // Afficher l'état de chargement
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            // Envoyer l'email en utilisant EmailJS
            if (window.emailConfig) {
                const templateParams = {
                    from_name: data.name || 'Visiteur du site',
                    from_email: data.email || 'no-reply@votresite.com',
                    to_email: 'innocentdjolo43@gmail.com', // Adresse du destinataire
                    to_name: 'Innocent', // Nom du destinataire (optionnel)
                    message: data.message || 'Aucun message fourni',
                    reply_to: data.email || 'no-reply@votresite.com',
                    // Ces champs doivent correspondre exactement aux variables de votre template EmailJS
                    user_id: window.emailConfig.userId,
                    service_id: window.emailConfig.serviceId,
                    template_id: window.emailConfig.templateId
                };
                
                console.log('Envoi du formulaire avec les paramètres:', templateParams);
                
                // Vérification des champs requis
                if (!templateParams.from_email || !templateParams.message) {
                    showNotification('Veuillez remplir tous les champs requis.', 'error');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    return;
                }
                
emailjs.send(
                    window.emailConfig.serviceId, 
                    window.emailConfig.templateId,  // Correction ici : utilisation de window.emailConfig au lieu de window.config
                    templateParams,
                    window.emailConfig.userId
                )
                .then(function(response) {
                    showNotification('Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
                    contactForm.reset();
                })
                .catch(function(error) {
                    console.error('EmailJS error:', error);
                    showNotification('Erreur lors de l\'envoi du message. Veuillez réessayer plus tard.', 'error');
                })
                .finally(function() {
                    // Réinitialiser l'état du bouton
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
            } else {
                showNotification('Configuration EmailJS en cours de chargement. Veuillez réessayer dans quelques instants.', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Gestionnaires de clic pour les cartes de projets
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.project-title').textContent;
            showNotification(`Projet sélectionné: ${title}`, 'info');
        });
    });
    
    // Ajouter un effet de survol aux badges technologiques
    const techPills = document.querySelectorAll('.tech-pill');
    techPills.forEach(pill => {
        pill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.1)';
        });
        
        pill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
        });
    });
    
    // Animations de défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les éléments pour les animations de défilement
    const animateElements = document.querySelectorAll('.project-card, .exp-item, .tech-pill');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Effet de défilement de la barre de navigation
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'var(--card)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            navbar.style.borderRadius = 'var(--radius-lg)';
            navbar.style.padding = '16px 24px';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
            navbar.style.borderRadius = '0';
            navbar.style.padding = '24px 0';
        }
        
        lastScroll = currentScroll;
    });
    
    // Toggle du menu mobile (si nécessaire pour le responsive)
    function createMobileMenu() {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelector('.nav-links');
        const navActions = document.querySelector('.nav-actions');
        
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-toggle')) {
                const toggle = document.createElement('div');
                toggle.className = 'mobile-menu-toggle';
                toggle.innerHTML = `
                    <span></span>
                    <span></span>
                    <span></span>
                `;
                
                navActions.insertBefore(toggle, navActions.firstChild);
                
                toggle.addEventListener('click', function() {
                    navLinks.classList.toggle('active');
                });
                
                // Fermer le menu en cliquant à l'extérieur
                document.addEventListener('click', function(e) {
                    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
                        navLinks.classList.remove('active');
                    }
                });
                
                // Fermer le menu en cliquant sur les éléments de navigation
                navLinks.querySelectorAll('.nav-item').forEach(item => {
                    item.addEventListener('click', function() {
                        navLinks.classList.remove('active');
                    });
                });
            }
        } else {
            const toggle = document.querySelector('.mobile-menu-toggle');
            if (toggle) {
                toggle.remove();
            }
            navLinks.classList.remove('active');
        }
    }
    
    // Initialiser le menu mobile et gérer le redimensionnement
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);
});

// Fonctions utilitaires
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Créer un élément de notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style selon le type
    const colors = {
        success: 'var(--success)',
        error: 'var(--destructive)',
        info: 'var(--primary)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: var(--radius-lg);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animer l'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Ajouter un effet de frappe au titre du héros
function typeWriter() {
    const title = document.querySelector('.hero-content h1');
    if (!title) return;
    
    const text = title.innerHTML;
    title.innerHTML = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            title.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 500);
}

// Initialiser l'effet de frappe
window.addEventListener('load', typeWriter);
