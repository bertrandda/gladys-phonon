# Phonon TTS

Phonon TTS gives Gladys an **offline** voice: the texts to speak (scene
"Play a notification" announcements) are synthesized on your Gladys machine by
Gradium's [Phonon](https://huggingface.co/gradium) models, with no cloud
service or subscription. Once the model is downloaded, no internet connection is
needed.

## Prerequisites

- **Gladys 5.3 or later** (pluggable voices).
- **Gladys in `host` network mode** (standard installation): the speakers
  (Sonos, Google Cast, AirPlay…) download the audio from an address of your
  local network.
- About **1 GB of memory** and **150 MB of disk** free for the speech engine.
  A Raspberry Pi 4 or 5 is fine.
- For **every model but Phonon 31m**: a free
  [Hugging Face](https://huggingface.co) account.
  1. Open the model page, for instance
     [gradium/phonon-40m-fr](https://huggingface.co/gradium/phonon-40m-fr), and
     accept its terms of use (approval is instant).
  2. Create a **read** token at
     [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens).

  The **Phonon 31m** model (English only) needs no account.

Every model but Phonon 31m is licensed **CC BY-NC 4.0** (non-commercial use);
Phonon 31m and the catalog voices are licensed Apache 2.0.

## Configuration

Right after installation, the integration **does not speak**: no model is
selected by default and nothing is downloaded.

1. Open the **Configuration** tab of the integration.
2. Choose the **model**: a 40m model in your language (the best choice), the
   multilingual model (then choose its **language**), or Phonon 31m for English
   without an account. The 40m models speak Arabic, Dutch, English, Finnish,
   French, German, Hindi, Italian, Japanese, Korean, Norwegian, Polish,
   Portuguese, Spanish and Swedish; the multilingual model speaks French,
   English, German, Spanish and Portuguese. For English on a modest machine,
   Phonon 13.3m (22 MB), 6.8m (15 MB) and 4.5m (12 MB) are smaller and faster.
3. For every model but Phonon 31m, paste your **Hugging Face token**. It is
   only used for the download and never sent to the speech engine.
4. Choose the **voice**: the model's own voice, or one of the 165 voices of the
   Phonon catalog. Listen to them first on the
   [voice demo page](https://bertrandda.github.io/gladys-phonon/), which shows
   the exact name to pick in the list. Every voice works with every model, but
   sounds best in its own language, except with Phonon 4.5m, which only speaks
   its 9 built-in voices: Tilly (its default voice), Reuben, Sterling,
   Russell, Toby, Harper, Marlowe, Brooklyn and Freya.
5. Save. The status at the top of the screen follows the download (about
   75 MB for a 40m model), then the engine startup, until **Ready**.
6. Make Phonon TTS the voice of Gladys: **Integrations › Artificial
   Intelligence › Voice**, choose **Phonon TTS**.

Your "Play a notification" scenes now speak with Phonon.

Only the selected model and voice are kept on disk: switching model or voice
deletes the previous ones. While a new model downloads, the current voice keeps
speaking.

### Language of the multilingual model

The language sets how numbers, dates and symbols are read out. With
**Automatic**, each text is read in the language Gladys gives with it:

- a text spoken for a user (a message they send to a speaker, for instance) uses
  the language of that user;
- a scene has no user behind it: Gladys gives the language of the **first
  administrator**. If your scenes are written in another language, choose that
  language instead of Automatic;
- when the language is unknown, or not one of the five the model speaks, the
  text is read as English. **Test the voice** has no user either: it speaks
  English.

### Custom voice (Gradium Studio)

A voice designed or cloned in [Gradium Studio](https://studio.gradium.ai/)
works too:

1. Create an API key in Gradium Studio, paste it into **Gradium API key**, and
   save.
2. Run the **List my Gradium Studio voices** action: it shows the ID of each of
   your voices.
3. Choose **Custom voice** in the voice list, paste the ID into **Custom
   voice**, and save.

You can also enter the https URL of a Phonon voice file (`.safetensors`)
there. The voice is downloaded once.

### Advanced settings

- **Speech rate**: slower, normal or faster.
- **Model weights**: `q8` (recommended) is smaller and faster on a CPU; `f32`
  is larger and slower.

## Actions

- **Test the voice**: synthesizes a sentence (yours, or a sample one) and
  reports the length of the generated speech and the computing time.
- **List my Gradium Studio voices**: see above.
- **Update the model**: an installed model never changes on its own, even when
  Gradium publishes a new version. This action looks for one on Hugging Face
  and downloads it only if the model really changed. The current version keeps
  speaking meanwhile. The French and German 40m models were republished on
  11 December 2026: run it if you installed one of them before.
- **Restart the speech engine**: retries the download and restarts the engine,
  for instance after a network outage.

## Limitations

- **The voice assistant answers in text** with Phonon TTS: its page is served
  over HTTPS, and browsers refuse to play audio served over plain HTTP on the
  local network. Scene announcements speak normally.
- Gladys waits **30 seconds** at most for a synthesis. On a modest machine, a
  very long text is cut and only its beginning is spoken.
- A single-language model reads every text with the accent of its language.
  Only the multilingual model speaks several.
- **Phonon 4.5m** only speaks its 9 built-in voices: with any other voice
  (another catalog voice, a custom voice), it speaks with Tilly, and the
  status says so.

## Troubleshooting

- **"No model selected"**: choose a model and save.
- **"Gated model" / "Access denied"**: accept the terms on the Hugging Face
  page of the model **with the account of the token**, check the token, then
  save again.
- **"Cannot reach Hugging Face"**: Gladys needs the internet for the first
  download. Check the connection, then run **Restart the speech engine**.
- **The engine stops while starting**: check the logs of the `phonon`
  container in the Supervision block (not enough memory, unsupported CPU…).
- **The speakers play nothing**: check that Gladys runs in `host` network mode
  and that Phonon TTS is the voice selected in Integrations › Artificial
  Intelligence.
- The logs of the integration (Supervision block) detail every step.

Report an issue at
[github.com/bertrandda/gladys-phonon](https://github.com/bertrandda/gladys-phonon/issues).
