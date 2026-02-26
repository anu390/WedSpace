import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "welcome": "Your Forever Starts With the Perfect Venue",
            "find_halls": "Find Halls",
            "compare": "Compare",
            "guests": "Guests",
            "location": "Location",
            "login": "Login / Sign Up"
        }
    },
    ta: {
        translation: {
            "welcome": "உங்கள் நித்தியம் சரியான இடத்தில் தொடங்குகிறது",
            "find_halls": "மண்டபங்களைக் கண்டுபிடி",
            "compare": "ஒப்பிடு",
            "guests": "விருந்தினர்கள்",
            "location": "இடம்",
            "login": "உள்நுழை / பதிவு செய்"
        }
    },
    hi: {
        translation: {
            "welcome": "आपकी हमेशा की शुरुआत सही स्थान से होती है",
            "find_halls": "हॉल खोजें",
            "compare": "तुलना करें",
            "guests": "अतिथि",
            "location": "स्थान",
            "login": "लॉगिन / साइन अप"
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
