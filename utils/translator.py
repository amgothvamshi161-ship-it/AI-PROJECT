from googletrans import Translator

translator = Translator()

def translate(text, lang="en"):
    return translator.translate(text, dest=lang).text