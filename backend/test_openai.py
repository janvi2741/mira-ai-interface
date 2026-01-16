import openai

# Test OpenAI API
openai.api_key = "REMOVED_API_KEY"

try:
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        temperature=0.2,
        messages=[
            {"role": "system", "content": "You are MIRA-CORA. Start answers directly. Never use meta phrases."},
            {"role": "user", "content": "What is AI?"}
        ]
    )
    print("SUCCESS:", response.choices[0].message.content)
except Exception as e:
    print("ERROR:", str(e))
