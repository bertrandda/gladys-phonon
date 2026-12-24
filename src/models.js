// -----------------------------------------------------------------------------
// The Phonon checkpoints the integration offers (Hugging Face repos of Gradium).
//
// Every model but the 31m English one is gated: its files download only with
// the token of an account that accepted its terms (approval is automatic). A
// model keeps its id forever: it is the value stored in the `model` field of
// the configuration (see the manifest), so it is the repo name, even where
// Gradium announces a rounder one (`phonon-13m-en` redirects to 13.3m).
//
// Phonon 4.5m speaks only the voices built into its weights: its config.json
// lists them (src/hub.js `builtInVoices`), so nothing here says it.
// -----------------------------------------------------------------------------

// The languages of the multilingual model: the single-language 40m models
// cover more (src/voiceLabels.js names them all).
export const MULTILINGUAL_LANGUAGES = ['fr', 'en', 'de', 'es', 'pt'];

// `language` value of the multilingual model that follows the language Gladys
// sends with each text (stored in the configuration: it never changes).
export const LANGUAGE_AUTO = 'auto';
// What it speaks when Gladys sends none, or one the model does not speak: the
// default of the server image.
const AUTO_FALLBACK = 'en';

const NC = 'CC BY-NC 4.0';

export const MODELS = [
  {
    id: 'phonon-40m-fr',
    repo: 'gradium/phonon-40m-fr',
    label: 'Phonon 40m · Français',
    languages: ['fr'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-en',
    repo: 'gradium/phonon-40m-en',
    label: 'Phonon 40m · English',
    languages: ['en'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-de',
    repo: 'gradium/phonon-40m-de',
    label: 'Phonon 40m · Deutsch',
    languages: ['de'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-es',
    repo: 'gradium/phonon-40m-es',
    label: 'Phonon 40m · Español',
    languages: ['es'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-pt',
    repo: 'gradium/phonon-40m-pt',
    label: 'Phonon 40m · Português',
    languages: ['pt'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-ar',
    repo: 'gradium/phonon-40m-ar',
    label: 'Phonon 40m · العربية',
    languages: ['ar'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-nl',
    repo: 'gradium/phonon-40m-nl',
    label: 'Phonon 40m · Nederlands',
    languages: ['nl'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-fi',
    repo: 'gradium/phonon-40m-fi',
    label: 'Phonon 40m · Suomi',
    languages: ['fi'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-hi',
    repo: 'gradium/phonon-40m-hi',
    label: 'Phonon 40m · हिन्दी',
    languages: ['hi'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-it',
    repo: 'gradium/phonon-40m-it',
    label: 'Phonon 40m · Italiano',
    languages: ['it'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-ja',
    repo: 'gradium/phonon-40m-ja',
    label: 'Phonon 40m · 日本語',
    languages: ['ja'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-ko',
    repo: 'gradium/phonon-40m-ko',
    label: 'Phonon 40m · 한국어',
    languages: ['ko'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-no',
    repo: 'gradium/phonon-40m-no',
    label: 'Phonon 40m · Norsk',
    languages: ['no'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-pl',
    repo: 'gradium/phonon-40m-pl',
    label: 'Phonon 40m · Polski',
    languages: ['pl'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-sv',
    repo: 'gradium/phonon-40m-sv',
    label: 'Phonon 40m · Svenska',
    languages: ['sv'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-40m-multilingual',
    repo: 'gradium/phonon-40m-multilingual',
    label: 'Phonon 40m · Multilingual',
    languages: MULTILINGUAL_LANGUAGES,
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-31m-en',
    repo: 'gradium/phonon-31m-en',
    label: 'Phonon 31m · English',
    languages: ['en'],
    license: 'Apache 2.0',
    gated: false,
  },
  {
    id: 'phonon-13.3m-en',
    repo: 'gradium/phonon-13.3m-en',
    label: 'Phonon 13.3m · English',
    languages: ['en'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-6.8m-en',
    repo: 'gradium/phonon-6.8m-en',
    label: 'Phonon 6.8m · English',
    languages: ['en'],
    license: NC,
    gated: true,
  },
  {
    id: 'phonon-4.5m-en-9voices',
    repo: 'gradium/phonon-4.5m-en-9voices',
    label: 'Phonon 4.5m · English',
    languages: ['en'],
    license: NC,
    gated: true,
  },
];

/**
 * @param {string} id - Model id.
 * @returns {object|undefined} The model, or undefined for an unknown id.
 */
export function findModel(id) {
  return MODELS.find((model) => model.id === id);
}

/**
 * The two-letter language of a Gladys language tag: `fr-FR` -> `fr`.
 * @param {string|null|undefined} language
 * @returns {string|null}
 */
export function normalizeLanguage(language) {
  if (typeof language !== 'string' || language.trim() === '') {
    return null;
  }
  return language.trim().slice(0, 2).toLowerCase();
}

/**
 * The model and normalization language the configuration asks for.
 * @param {{ model?: string|null, language?: string|null }} config - Normalized config.
 * @returns {{ model: object, lang: string, followUser?: true } | { error: { en: string, fr: string } } | null}
 *   `null` while no model is selected (the integration stays unusable).
 *   `followUser`: each text is read in the language of its request when the
 *   model speaks it, `lang` being the fallback.
 */
export function resolveModel(config) {
  if (!config.model) {
    return null;
  }
  const model = findModel(config.model);
  if (!model) {
    return {
      error: {
        en: `Unknown model "${config.model}": choose a model again in the configuration.`,
        fr: `Modèle inconnu « ${config.model} » : choisissez de nouveau un modèle dans la configuration.`,
      },
    };
  }
  if (model.languages.length === 1) {
    return { model, lang: model.languages[0] };
  }
  if (config.language === LANGUAGE_AUTO) {
    return { model, lang: AUTO_FALLBACK, followUser: true };
  }
  const lang = normalizeLanguage(config.language);
  if (!lang || !model.languages.includes(lang)) {
    return {
      error: {
        en: 'The multilingual model needs a language: choose one in the configuration.',
        fr: 'Le modèle multilingue a besoin d’une langue : choisissez-en une dans la configuration.',
      },
    };
  }
  return { model, lang };
}
