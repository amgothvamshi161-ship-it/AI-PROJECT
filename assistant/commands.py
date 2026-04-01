from utils.weather import get_weather

def process_command(text):
    text = text.lower()

    if "weather" in text:
        return get_weather("Vadodara")

    elif "hello" in text:
        return "Hello! I am your Jarvis assistant."

    return "I didn't understand that."