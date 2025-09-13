const translations = {
    en: {
        // Navigation
        nav_about: "About Us",
        nav_faq: "FAQ",
        nav_services: "Product",
        nav_download: "Download",
        nav_switch_lang: "Language",
        nav_signup: "Sign Up",
        nav_admin: "For Admin",
        
        // Footer
        footer_newsletter: "Newsletter",
        footer_newsletter_text: "Be the first one to know about discounts, offers and events",
        footer_email_label: "Email address",
        footer_email_placeholder: "Enter your email",
        footer_company: "Company",
        footer_about: "About Us",
        footer_careers: "Careers",
        footer_blog: "Blog",
        footer_press: "Press",
        footer_community: "Community",
        footer_refer: "Refer a Brand",
        footer_support: "Support",
        footer_help: "Help Center",
        footer_contact: "Contact Us",
        footer_legal: "Legal",
        footer_privacy: "Privacy",
        footer_terms: "Terms of Service",
        footer_cookies: "Cookies",
        footer_copyright: "© 2025 HandyQServe. All rights reserved.",
        
        // Cookie Section
        cookie_title: "This website uses cookies",
        cookie_description: "Our website use cookies. By continuing, we assume your permission to deploy cookies as detailed in our",
        cookie_policy: "Cookie Policy.",
        cookie_settings: "Change cookie settings",
        cookie_analytical: "Analytical",
        cookie_analytical_desc: "Our website use cookies. By continuing, we assume your permission to deploy cookies as detailed in our Cookie Policy.",
        cookie_external: "External media",
        cookie_external_desc: "Our website use cookies. By continuing, we assume your permission to deploy cookies as detailed in our Cookie Policy.",
        cookie_marketing: "Marketing",
        cookie_marketing_desc: "Our website use cookies. By continuing, we assume your permission to deploy cookies as detailed in our Cookie Policy.",
        cookie_decline: "Decline cookies",
        cookie_accept: "Accept all cookies"
    },
    fr: {
        // Navigation
        nav_about: "À propos de nous",
        nav_faq: "FAQ",
        nav_services: "Produit",
        nav_download: "Télécharger",
        nav_switch_lang: "Langue",
        nav_signup: "S'inscrire",
        nav_admin: "Pour l'administrateur",
        
        // Footer
        footer_newsletter: "Bulletin d'information",
        footer_newsletter_text: "Soyez le premier à connaître les remises, offres et événements",
        footer_email_label: "Adresse courriel",
        footer_email_placeholder: "Entrez votre courriel",
        footer_company: "Entreprise",
        footer_about: "À propos de nous",
        footer_careers: "Carrières",
        footer_blog: "Blog",
        footer_press: "Presse",
        footer_community: "Communauté",
        footer_refer: "Référer une marque",
        footer_support: "Support",
        footer_help: "Centre d'aide",
        footer_contact: "Nous contacter",
        footer_legal: "Légal",
        footer_privacy: "Confidentialité",
        footer_terms: "Conditions de service",
        footer_cookies: "Témoins",
        footer_copyright: "© 2025 HandyQServe. Tous droits réservés.",
        
        // Cookie Section
        cookie_title: "Ce site web utilise des cookies",
        cookie_description: "Notre site web utilise des cookies. En continuant, nous supposons votre permission de déployer des cookies comme détaillé dans notre",
        cookie_policy: "Politique de cookies.",
        cookie_settings: "Modifier les paramètres des cookies",
        cookie_analytical: "Analytique",
        cookie_analytical_desc: "Notre site web utilise des cookies. En continuant, nous supposons votre permission de déployer des cookies comme détaillé dans notre Politique de cookies.",
        cookie_external: "Médias externes",
        cookie_external_desc: "Notre site web utilise des cookies. En continuant, nous supposons votre permission de déployer des cookies comme détaillé dans notre Politique de cookies.",
        cookie_marketing: "Marketing",
        cookie_marketing_desc: "Notre site web utilise des cookies. En continuant, nous supposons votre permission de déployer des cookies comme détaillé dans notre Politique de cookies.",
        cookie_decline: "Refuser les cookies",
        cookie_accept: "Accepter tous les cookies"
    }
};

// Current language state
let currentLanguage = localStorage.getItem('preferredLanguage') || 'en';

// Language switching function
function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // update button text
    document.querySelector('.lang-btn').textContent = lang === 'en' ? 'FR' : 'EN';

    // Update language flag
    const enFlag = `<img src="./images/GBP-flag.svg" alt="English" class="lang-flag">`;
    const frFlag = `<img src="./images/EUR-flag.svg" alt="French" class="lang-flag">`;

    // Update download image
    const enBanner = `<img src="images/download.webp" alt="Download HandyQServe" class="img-fluid" style="width: 100%; height: auto;">`;
    const frBanner = `<img src="images/download-fr.webp" alt="Télécharger HandyQServe" class="img-fluid" style="width: 100%; height: auto;">`;
    document.getElementById('download-img-link').innerHTML = lang === 'en' ? enBanner : frBanner;

    document.getElementById('lang-flag').innerHTML = lang === 'en' ? frFlag : enFlag;
    
    // Update all translatable elements
    updatePageContent();
}

// Update page content with translations
function updatePageContent() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    // Handle placeholder translations
    const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });

    // Update title
    const titleKey = currentLanguage === 'fr' ? 'HandyQServe - Bienvenue' : 'HandyQServe - Welcome';
    document.title = titleKey;
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    switchLanguage(currentLanguage);
});
