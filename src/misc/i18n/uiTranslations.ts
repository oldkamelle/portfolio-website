export const defaultLang = 'sq';

export const ui: UiTranslations = {
    'sq': {
        'meta.description': 'Faqja personale e oldkamelle, që përmban vizatime dhe shkrime vetjake',

        'nav.contact': "Kontakt",
        'nav.language': "Gjuha",

        'portfolio.tagline': "Artiste tradicionale & digjitale",
        
        'nav.portfolio': "Portofoli",
        'nav.about': "Përreth meje",
        'nav.illustrations': "Vizatime",
        'nav.animatics': "Animacione",
        'nav.writings': "Shkrime",

        "return-to-archive": "Rikthehu te arkiva",
    },
    'en': {
        'meta.description': 'oldkamelle\'s personal website, showcasing personal and fandom art and writings',

        'nav.contact': "'nav.contact'",
        'nav.language': "'nav.language'",
        
        'portfolio.tagline': "Traditional & digital artist",
        
        'nav.portfolio': "Portfolio",
        'nav.about': "About",
        'nav.illustrations': "Illustrations",
        'nav.animatics': "Animatics",
        'nav.writings': "Drabbles",

        "return-to-archive": "Return to archive",
    }
} as const;

interface UiTranslations {
    [key: string]: {
        'meta.description': string,
        'nav.contact': string,
        'nav.language': string,

        'portfolio.tagline': string,

        'nav.portfolio': string,
        'nav.about': string,
        'nav.illustrations': string,
        'nav.animatics': string,
        'nav.writings': string,

        'return-to-archive': string,
    }
}