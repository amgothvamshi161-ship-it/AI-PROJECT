from openai import OpenAI

# 🔥 PUT YOUR REAL API KEY HERE
client = OpenAI(api_key="sk-or-v1-f2c...98e")

def ask_ai(question):
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are Jarvis, a smart AI assistant."},
                {"role": "user", "content": question}
            ]
        )
        return response.choices[0].message.content

    except Exception as e:
        print("AI ERROR:", e)
        return "hey,Boss this is an just MODEL."