from flask import Flask, request, jsonify
from flask_cors import CORS
import ollama
import pyttsx3
import threading
import logging

app = Flask(__name__)
CORS(app)

# Suppress Flask's default access logs
log = logging.getLogger('werkzeug')
log.setLevel(logging.ERROR)

# Global conversation memory
conversation_history = []

# Threaded speech engine
def speak_threaded(text):
    engine = pyttsx3.init()
    engine.say(text)
    engine.runAndWait()
    engine.stop()

@app.route('/chat', methods=['POST'])
def chat_endpoint():
    user_message = request.json.get('message')
    if not user_message:
        return jsonify({"reply": "Error: No message provided"}), 400

    print(f"User: {user_message}")
    conversation_history.append({"role": "user", "content": user_message})

    try:
        response = ollama.chat(model='llama3', messages=conversation_history)
        reply = response['message']['content']
        conversation_history.append({"role": "assistant", "content": reply})
    except Exception as e:
        reply = f"[Error] Could not get response from Ollama: {e}"

    return jsonify({"reply": reply})

@app.route('/speak', methods=['POST'])
def speak_endpoint():
    text = request.json.get('text')
    if text:
        print(f"[Speak] {text}")
        threading.Thread(target=speak_threaded, args=(text,)).start()
        return jsonify({"status": "speaking"})
    return jsonify({"status": "no text"}), 400

if __name__ == '__main__':
    print("Running Flask backend at http://127.0.0.1:5000")
    app.run(debug=True, port=5000, use_reloader=False)
