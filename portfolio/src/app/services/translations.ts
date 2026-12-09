/**
 * UI strings of the portfolio. French is the reference: every key it defines
 * must also exist in English (checked by the compiler).
 */
const fr = {
  // Navbar
  'nav.about': 'À propos',
  'nav.projects': 'Projets',
  'nav.writing': 'Écriture',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Ouvrir le menu',
  'nav.lightMode': 'Mode clair',
  'nav.darkMode': 'Mode sombre',
  'nav.enableLightMode': 'Activer le mode clair',
  'nav.enableDarkMode': 'Activer le mode sombre',
  'nav.switchLang': 'Passer en anglais',
  'hero.logoAlt': 'Logo HD',

  // Hero
  'hero.available': 'Disponible pour projets',
  'hero.tagline': 'Ingénieur de systèmes. Auteur d’histoires.',
  'hero.intro': 'Je conçois des logiciels qui fonctionnent et j’écris des histoires qui comptent. Deux métiers. Une vision.',
  'hero.ctaProjects': 'Découvrir mes projets',
  'hero.ctaContact': 'Me contacter',
  'hero.scroll': 'DÉFILER',

  // About
  'about.label': 'À propos',
  'about.engineer': 'Ingénieur logiciel',
  'about.engineerDesc': 'Systèmes · API · architecture',
  'about.writer': 'Scénariste',
  'about.writerDesc': 'Idées · scénarios · récits',
  'about.statStories': 'Récits en cours',
  'about.statUniverse': 'Univers',
  'about.quote1': 'Chaque système raconte une histoire.',
  'about.quote2': 'Chaque histoire suit sa logique.',
  'about.text': 'J’évolue à la croisée de la logique et de l’imagination. Le jour, je conçois des systèmes qui résolvent de vrais problèmes avec un code propre et évolutif. La nuit, j’écris des récits qui explorent ce que signifie être humain.\n\nCette dualité n’est pas une contradiction : c’est la source de tout ce que je crée. La rigueur de l’ingénierie aiguise mon écriture. L’empathie du récit approfondit mon ingénierie.\n\nChaque système que je construis raconte une histoire. Chaque histoire que j’écris suit un système bien défini.',

  // Projects
  'projects.label': 'Ingénierie',
  'projects.title': 'Projets sélectionnés',
  'projects.sub': 'Des systèmes conçus avec soin, pour résoudre des problèmes concrets.',
  'projects.featured': 'À la une',
  'projects.github': 'Code source sur GitHub',
  'projects.demo': 'Voir la démo',
  'projects.empty': 'Aucun projet à afficher pour le moment.',

  // Stories
  'stories.label': 'Écriture',
  'stories.title': 'Le carnet',
  'stories.sub': 'Des idées de films, des récits et des univers en construction.',
  'stories.all': 'Tout',
  'stories.readMore': 'Lire le récit',
  'stories.empty': 'Aucun récit dans cette catégorie pour le moment.',
  'type.film_idea': 'Idée de film',
  'type.film_idea.plural': 'Idées de films',
  'type.script': 'Scénario',
  'type.script.plural': 'Scénarios',
  'type.synopsis': 'Synopsis',
  'type.synopsis.plural': 'Synopsis',
  'type.article': 'Article',
  'type.article.plural': 'Articles',
  'status.published': 'publié',
  'status.draft': 'brouillon',

  // Story detail
  'story.back': 'Retour au carnet',
  'story.more': 'Plus de récits',
  'story.notFound': 'Récit introuvable',
  'story.notFoundText': 'Ce récit n’existe pas ou n’est pas encore publié.',
  'story.loading': 'Chargement…',

  // Contact
  'contact.label': 'Contact',
  'contact.title1': 'Construisons',
  'contact.title2': 'la suite.',
  'contact.message': 'Construisons quelque chose — ou racontons une histoire ensemble.',
  'contact.email': 'Écrivez-moi',
  'contact.footer': 'Conçu avec précision.',

  // SEO
  'seo.description': 'Hugues-Devallois — Ingénieur logiciel & scénariste. Je construis des systèmes et j’écris des histoires.',
  'seo.storyNotFound': 'Récit introuvable — HD',
};

export type TranslationKey = keyof typeof fr;

const en: Record<TranslationKey, string> = {
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.writing': 'Writing',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Open menu',
  'nav.lightMode': 'Light mode',
  'nav.darkMode': 'Dark mode',
  'nav.enableLightMode': 'Enable light mode',
  'nav.enableDarkMode': 'Enable dark mode',
  'nav.switchLang': 'Switch to French',
  'hero.logoAlt': 'HD logo',

  'hero.available': 'Available for projects',
  'hero.tagline': 'Engineer of Systems. Writer of Stories.',
  'hero.intro': 'I build software that works and write stories that matter. Two crafts. One vision.',
  'hero.ctaProjects': 'Explore my projects',
  'hero.ctaContact': 'Get in touch',
  'hero.scroll': 'SCROLL',

  'about.label': 'About',
  'about.engineer': 'Software engineer',
  'about.engineerDesc': 'Systems · APIs · architecture',
  'about.writer': 'Screenwriter',
  'about.writerDesc': 'Ideas · scripts · stories',
  'about.statStories': 'Stories in progress',
  'about.statUniverse': 'Universe',
  'about.quote1': 'Every system tells a story.',
  'about.quote2': 'Every story follows its own logic.',
  'about.text': 'I exist at the intersection of logic and imagination. By day, I architect systems that solve real problems with clean, scalable code. By night, I craft narratives that explore what it means to be human.\n\nThis duality isn’t a contradiction — it’s the source of everything I create. The discipline of engineering sharpens my storytelling. The empathy of narrative writing deepens my engineering.\n\nEvery system I build tells a story. Every story I write follows a system.',

  'projects.label': 'Engineering',
  'projects.title': 'Selected projects',
  'projects.sub': 'Carefully designed systems that solve real problems.',
  'projects.featured': 'Featured',
  'projects.github': 'Source code on GitHub',
  'projects.demo': 'View the demo',
  'projects.empty': 'No projects to show yet.',

  'stories.label': 'Writing',
  'stories.title': 'The notebook',
  'stories.sub': 'Film ideas, stories and worlds in the making.',
  'stories.all': 'All',
  'stories.readMore': 'Read the story',
  'stories.empty': 'No stories in this category yet.',
  'type.film_idea': 'Film idea',
  'type.film_idea.plural': 'Film ideas',
  'type.script': 'Script',
  'type.script.plural': 'Scripts',
  'type.synopsis': 'Synopsis',
  'type.synopsis.plural': 'Synopses',
  'type.article': 'Article',
  'type.article.plural': 'Articles',
  'status.published': 'published',
  'status.draft': 'draft',

  'story.back': 'Back to the notebook',
  'story.more': 'More stories',
  'story.notFound': 'Story not found',
  'story.notFoundText': 'This story does not exist or is not published yet.',
  'story.loading': 'Loading…',

  'contact.label': 'Contact',
  'contact.title1': 'Let’s build',
  'contact.title2': 'what’s next.',
  'contact.message': 'Let’s build something — or tell a story together.',
  'contact.email': 'Write to me',
  'contact.footer': 'Crafted with precision.',

  'seo.description': 'Hugues-Devallois — Software Engineer & Screenwriter. Building systems and writing stories.',
  'seo.storyNotFound': 'Story not found — HD',
};

export const TRANSLATIONS: Record<'fr' | 'en', Record<TranslationKey, string>> = { fr, en };
