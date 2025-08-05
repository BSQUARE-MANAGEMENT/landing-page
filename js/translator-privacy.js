const translations = {
    en: {
        nav_about: "About Us",
        nav_faq: "FAQ",
        nav_services: "Services",
        nav_download: "Download",
        nav_switch_lang: "Language",
        nav_admin: "For Admin",
        privacy_title: "Privacy Policy",
        privacy_last_updated: "Last updated: May 25, 2025",
        privacy_intro_title: "Introduction",
        privacy_consent_title: "Consent",
        privacy_age_title: "Age Restriction",
        privacy_protection_title: "Data Protection Policies",
        privacy_info_title: "Information We Collect",
        privacy_using_data_title: "Using Your Personal Data",
        privacy_accuracy_title: "Data Accuracy",
        privacy_retention_title: "Data Retention",
        privacy_confidentiality_title: "Data Confidentiality",
        privacy_disclosure_title: "Disclosure",
        privacy_transfer_title: "Transfer of Personal Data",
        privacy_rights_title: "Your Rights",
        privacy_security_title: "Website Security",
        privacy_cookies_title: "Use of Cookies",
        privacy_retain_title: "Data We Retain",
        privacy_breach_title: "Data Breach Management Procedure",
        privacy_liability_title: "Limitation of Liability",
        privacy_changes_title: "Changes to this Privacy Policy",
        privacy_contact_title: "Contact Us"
    },
    fr: {
        nav_about: "À propos de nous",
        nav_faq: "FAQ",
        nav_services: "Services",
        nav_download: "Télécharger",
        nav_switch_lang: "Langue",
        nav_admin: "Pour l'administrateur",
        privacy_title: "Politique de confidentialité",
        privacy_last_updated: "Dernière mise à jour : 25 mai 2025",
        privacy_intro_title: "Introduction",
        privacy_consent_title: "Consentement",
        privacy_age_title: "Restriction d'âge",
        privacy_protection_title: "Politiques de protection des données",
        privacy_info_title: "Informations que nous collectons",
        privacy_using_data_title: "Utilisation de vos données personnelles",
        privacy_accuracy_title: "Exactitude des données",
        privacy_retention_title: "Conservation des données",
        privacy_confidentiality_title: "Confidentialité des données",
        privacy_disclosure_title: "Divulgation",
        privacy_transfer_title: "Transfert de données personnelles",
        privacy_rights_title: "Vos droits",
        privacy_security_title: "Sécurité du site Web",
        privacy_cookies_title: "Utilisation des cookies",
        privacy_retain_title: "Données que nous conservons",
        privacy_breach_title: "Procédure de gestion des violations de données",
        privacy_liability_title: "Limitation de responsabilité",
        privacy_changes_title: "Modifications de cette politique de confidentialité",
        privacy_contact_title: "Contactez-nous"
    }
};

let currentLanguage = localStorage.getItem('preferredLanguage') || 'en';

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);
    document.documentElement.lang = lang;
    document.querySelector('.lang-btn').textContent = lang === 'en' ? 'FR' : 'EN';
    const enFlag = `<img src='./images/GBP-flag.svg' alt='English' class='lang-flag'>`;
    const frFlag = `<img src='./images/EUR-flag.svg' alt='French' class='lang-flag'>`;
    document.getElementById('lang-flag').innerHTML = lang === 'en' ? frFlag : enFlag;
    updatePageContent();
}

function updatePageContent() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    switchLanguage(currentLanguage);
});
