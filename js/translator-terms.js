
const translations = {
    en: {
        nav_about: "About Us",
        nav_faq: "FAQ",
        nav_services: "Services",
        nav_download: "Download",
        nav_switch_lang: "Language",
        nav_admin: "For Admin",
        terms_title: "Terms And Conditions",
        terms_last_updated: "Last updated: May 25, 2025",
        terms_intro_title: "Introduction",
        terms_intro_1: "Welcome to HandyQServe, a registered and licensed technology company based in Lagos, Nigeria. You agree that by accessing or using our website https://www.handyqserve.com you acknowledge that you have read, understood and agree to be bound by all these Terms and Conditions. Please read them carefully before using our services, if you do not agree to all of these Terms and Conditions, then you are expressly prohibited from using the Site and you must cease use instantly. These Terms and Conditions constitute a legally binding agreement made between you and HandyQServe, outlining your access and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected. Additional Terms and Conditions or documents that may be posted on the Site intermittently are hereby expressly incorporated herein by reference. We reserve the right to modified these terms and conditions at any time and for any reason. Notice of any change will be communicated by updating the 'last updated' date and you accept to waive any right to receive this notice in any specific manner. It is your responsibility to periodically review these Terms and Conditions to stay informed of updates. You will be subject to and will be deemed to have been made aware of and to have accepted, the changes in any revised Terms and Conditions by your continued use of the Site after the date such revised Terms and Conditions are posted. The information provided on the Site is not intended for distribution to or use by any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject us to any registration requirement within such jurisdiction or country. Accordingly, those persons who choose to access the Site from other locations do so on their own initiative and are solely responsible for compliance with local laws, if and to the extent to which the local laws are applicable.",
    },
    fr: {
        nav_about: "À propos de nous",
        nav_faq: "FAQ",
        nav_services: "Services",
        nav_download: "Télécharger",
        nav_switch_lang: "Langue",
        nav_admin: "Pour l'administrateur",
        terms_title: "Conditions de service",
        terms_last_updated: "Dernière mise à jour : 25 mai 2025",
        terms_intro_title: "Introduction",
        terms_intro_1: "Bienvenue sur HandyQServe, une entreprise technologique enregistrée et agréée basée à Lagos, Nigeria. En accédant ou en utilisant notre site Web https://www.handyqserve.com, vous reconnaissez avoir lu, compris et accepté d'être lié par toutes ces conditions générales. Veuillez les lire attentivement avant d'utiliser nos services, si vous n'acceptez pas toutes ces conditions générales, vous êtes expressément interdit d'utiliser le site et vous devez cesser immédiatement. Ces conditions générales constituent un accord juridiquement contraignant entre vous et HandyQServe, définissant votre accès et votre utilisation du site Web ainsi que tout autre support, canal médiatique, site Web mobile ou application mobile lié ou autrement connecté. Des conditions générales supplémentaires ou des documents pouvant être publiés sur le site de temps à autre sont expressément incorporés ici par référence. Nous nous réservons le droit de modifier ces conditions générales à tout moment et pour quelque raison que ce soit. L'avis de tout changement sera communiqué en mettant à jour la date de \"dernière mise à jour\" et vous acceptez de renoncer à tout droit de recevoir cet avis de quelque manière spécifique que ce soit. Il est de votre responsabilité de consulter périodiquement ces conditions générales pour rester informé des mises à jour. Vous serez soumis et serez réputé avoir pris connaissance et accepté les modifications apportées à toute condition générale révisée par votre utilisation continue du site après la date de publication de ces conditions générales révisées. Les informations fournies sur le site ne sont pas destinées à être distribuées ou utilisées par toute personne ou entité dans toute juridiction ou pays où une telle distribution ou utilisation serait contraire à la loi ou à la réglementation ou qui nous soumettrait à une exigence d'enregistrement dans cette juridiction ou ce pays. En conséquence, les personnes qui choisissent d'accéder au site à partir d'autres endroits le font de leur propre initiative et sont seules responsables du respect des lois locales, si et dans la mesure où les lois locales sont applicables.",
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
