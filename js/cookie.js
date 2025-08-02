const COOKIE_CONSENT_KEY = 'cookie-consent';
const COOKIE_PREFERENCES_KEY = 'cookie-preferences';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCookieWidget();
    setupCheckboxHandlers();
});

function initializeCookieWidget() {
    // Check if user has already made a choice
    const consentGiven = getCookie(COOKIE_CONSENT_KEY);
    console.log('Cookie consent status:', consentGiven);
    
    if (!consentGiven) {
        // Show widget if no consent given
        showCookieWidget();
    } else {
        // Hide widget if consent already given
        hideCookieWidget();
        // Load saved preferences
        loadSavedPreferences();
    }
}

function showCookieWidget() {
    document.getElementById('cookieOverlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function hideCookieWidget() {
    document.getElementById('cookieOverlay').classList.add('hidden');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function setupCheckboxHandlers() {
    // Handle custom checkbox clicks
    document.querySelectorAll('.custom-checkbox:not(.disabled)').forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            const input = this.querySelector('input');
            const isChecked = input.checked;
            
            // Toggle checkbox state
            input.checked = !isChecked;
            this.classList.toggle('checked', !isChecked);
        });
    });
}

function acceptCookies() {
    // Set all cookies to accepted
    const preferences = {
        analytical: true,
        externalMedia: document.getElementById('externalMedia').checked,
        marketing: document.getElementById('marketing').checked,
        timestamp: new Date().toISOString()
    };
    
    // Save consent and preferences
    setCookie(COOKIE_CONSENT_KEY, 'accepted', 365);
    setCookie(COOKIE_PREFERENCES_KEY, JSON.stringify(preferences), 365);
    
    // Hide widget
    hideCookieWidget();
    
    // Initialize analytics/marketing scripts based on preferences
    initializeScripts(preferences);
    
    console.log('Cookies accepted:', preferences);
}

function declineCookies() {
    // Set only essential cookies
    const preferences = {
        analytical: true, // Essential cookies always enabled
        externalMedia: false,
        marketing: false,
        timestamp: new Date().toISOString()
    };
    
    // Save consent and preferences
    setCookie(COOKIE_CONSENT_KEY, 'declined', 365);
    setCookie(COOKIE_PREFERENCES_KEY, JSON.stringify(preferences), 365);
    
    // Hide widget
    hideCookieWidget();
    
    // Initialize only essential scripts
    initializeScripts(preferences);
    
    console.log('Cookies declined, only essential cookies enabled:', preferences);
}

function loadSavedPreferences() {
    const savedPreferences = getCookie(COOKIE_PREFERENCES_KEY);
    if (savedPreferences) {
        try {
            const preferences = JSON.parse(savedPreferences);
            initializeScripts(preferences);
        } catch (e) {
            console.error('Error parsing saved cookie preferences:', e);
        }
    }
}

function initializeScripts(preferences) {
    // Initialize scripts based on user preferences
    if (preferences.analytical) {
        // Initialize analytics (e.g., Google Analytics)
        console.log('Analytics enabled');
    }
    
    if (preferences.externalMedia) {
        // Initialize external media (e.g., YouTube embeds)
        console.log('External media enabled');
    }
    
    if (preferences.marketing) {
        // Initialize marketing pixels (e.g., Facebook Pixel, Google Ads)
        console.log('Marketing cookies enabled');
    }
}

// Cookie utility functions
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

// For demo purposes - reset cookies
function resetCookieConsent() {
    deleteCookie(COOKIE_CONSENT_KEY);
    deleteCookie(COOKIE_PREFERENCES_KEY);
    location.reload();
}