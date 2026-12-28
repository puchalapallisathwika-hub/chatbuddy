"""
ChatBuddy — Your Friendly Chat Assistant (Python Console Edition)

A simple, clean, rule-based chatbot using:
- Functions
- Loops
- if / elif / else conditions
- Case-insensitive input handling
- User input/output (no paid APIs or API keys required)

Run with:
    python chatbuddy.py
"""

from datetime import datetime


def normalize_message(raw_input: str) -> str:
    """Clean punctuation, lowercase text, and collapse extra spaces."""
    punctuation = "?!.,;:\"'()"
    cleaned = ""

    for char in raw_input.strip().lower():
        if char not in punctuation:
            cleaned += char

    return " ".join(cleaned.split())


def get_chatbot_reply(user_message: str) -> str:
    """Return a friendly rule-based reply for the given user message."""
    message = normalize_message(user_message)

    if message == "":
        return "Please type a message so I can chat with you!"
    elif message in ("hello", "hi", "hey"):
        return "Hi! Welcome to ChatBuddy!"
    elif message in ("how are you", "how are you doing", "how r u"):
        return "I'm fine, thanks! How can I help you?"
    elif message in ("what is your name", "whats your name", "who are you"):
        return "I'm ChatBuddy, your friendly assistant!"
    elif message in ("what can you do", "help", "what do you do"):
        return "I can chat with you and answer basic questions!"
    elif message in ("thank you", "thanks", "thank you so much", "thx"):
        return "You're welcome!"
    elif message in ("bye", "goodbye", "see you", "see ya"):
        return "Goodbye! Have a wonderful day!"
    elif message == "good morning":
        return "Good morning! Wishing you a bright and productive day ahead!"
    elif message == "good evening":
        return "Good evening! How can I brighten your day?"
    elif message in ("what time is it", "time"):
        return f"It's currently {datetime.now().strftime('%I:%M %p')}."
    elif message in ("tell me a joke", "joke"):
        return "Why do programmers prefer dark mode? Because light attracts bugs!"
    else:
        return (
            "I'm not sure how to answer that yet! Try asking me "
            '"Hello", "How are you?", "What is your name?", '
            '"What can you do?", "Thank you", or "Bye".'
        )


def run_chatbuddy() -> None:
    """Run the interactive ChatBuddy command-line conversation loop."""
    print("=" * 56)
    print("  ChatBuddy — Your Friendly Chat Assistant")
    print("=" * 56)
    print("ChatBuddy: Hi there! Welcome to ChatBuddy!")
    print("Tip: Try 'Hello', 'How are you?', 'What is your name?',")
    print("     'What can you do?', 'Thank you', or 'Bye' to exit.\n")

    while True:
        try:
            user_input = input("You: ")
        except (EOFError, KeyboardInterrupt):
            print("\nChatBuddy: Goodbye! Have a wonderful day!")
            break

        reply = get_chatbot_reply(user_input)
        print(f"ChatBuddy: {reply}\n")

        if normalize_message(user_input) in ("bye", "goodbye", "exit", "quit"):
            break


if __name__ == "__main__":
    run_chatbuddy()
