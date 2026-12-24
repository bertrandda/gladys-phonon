# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

### Added

- Ten new languages: Phonon 40m models in Arabic, Dutch, Finnish, Hindi,
  Italian, Japanese, Korean, Norwegian, Polish and Swedish (Hugging Face
  account and token, CC BY-NC 4.0), released by Gradium on 10 December 2026.
  The "Test the voice" action greets in each of them.
- 58 new voices of the Phonon voice catalog in these languages, in the voice
  list and on the demo page. The demo page names every language in its filter.
- Three small English models, released by Gradium on 15 December 2026 (Hugging
  Face account and token, CC BY-NC 4.0): Phonon 13.3m (22 MB), 6.8m (15 MB)
  and 4.5m (12 MB), faster on a modest machine. Phonon 4.5m only speaks its 9
  built-in voices: with any other voice, it speaks with its default one (Tilly)
  and the status says so.
- 5 new English voices of the catalog (Tilly, Reuben, Marlowe, Brooklyn and
  Sterling): 165 voices in all.
- "Automatic" language for the multilingual model: each text is read in the
  language of the user Gladys speaks to (the first administrator's for a
  scene). A language chosen in the configuration still applies to every text.
- "Update the model" action: downloads the newer version of the installed
  model, if Gradium published one. Run it if you installed the French or German
  40m model before 11 December 2026: Gradium republished both, the German one
  with a new default voice (Leon).

### Changed

- The speech engine moves from `ptts-openai-server` 0.4.1 to 0.10.1, which reads
  numbers, dates and symbols in the new languages, speaks the built-in voices of
  Phonon 4.5m, and reads English ranges, dates, versions, fractions and codes
  more naturally. Installed models and voices keep working: neither is
  downloaded again.

## [1.0.0] - 2026-10-26

## [0.1.1] - 2026-10-25

### Added

- Offline text-to-speech provider for Gladys (`tts` integration type): Gladys
  speaks scene notifications with Gradium's Phonon models, synthesized on the
  Gladys machine by the official `ptts-openai-server` image (sub-container).
- Seven models to choose from: Phonon 40m in French, English, German, Spanish,
  Portuguese and multilingual (Hugging Face account and token), and Phonon 31m
  in English (no account). No model is selected by default: nothing is
  downloaded and Gladys cannot speak until the administrator chooses one.
- The 102 voices of the Phonon voice catalog, the model's own voice, and custom
  voices from Gradium Studio (voice ID and API key, or the https URL of a voice
  file). Only the selected voice is downloaded.
- A demo page to listen to every voice before choosing it (GitHub Pages).
- Download progress, Hugging Face and Gradium errors and the engine state in the
  Configuration screen. The previous voice keeps speaking while a new model
  downloads. Once downloaded, everything works offline.
- Speech rate and model weights (q8 or f32) settings.
- Actions: test the voice, list the Gradium Studio voices of the account,
  restart the speech engine.
- A text too long to be spoken within the time Gladys waits is cut, and its
  beginning is spoken.
- Built on the integration SDK 0.16.0: Gladys' speech requests are answered by
  its `onTtsSynthesize` handler, which checks every clip before sending it.

[Unreleased]: https://github.com/bertrandda/gladys-phonon/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/bertrandda/gladys-phonon/compare/v0.1.1...v1.0.0
[0.1.1]: https://github.com/bertrandda/gladys-phonon/releases/tag/v0.1.1
