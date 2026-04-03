🤖 Igris AI Assistant
A sleek, modern, and fully local AI chatbot powered by Ollama (Llama 3). Featuring an interactive 3D Spline background, conversational memory, and dual voice capabilities (Speech-to-Text and Text-to-Speech), Igris offers a premium chat experience while keeping your data 100% private on your local machine.

PythonFlaskOllamaJS

✨ Features
🧠 Context-Aware Chat: Maintains conversation history for natural, flowing dialogue.
🎙️ Voice Input: Speak directly to the bot using the Web Speech API (Microphone required).
🔊 Voice Output: Hear the bot's responses read aloud using pyttsx3 (Threaded for non-blocking UI).
🌌 Stunning UI: Glassmorphism design paired with a seamless interactive 3D Spline background.
⏳ Typing Indicator: Smooth, animated bouncing dots while waiting for the AI to generate a response.
🔒 100% Local & Private: No data is sent to external cloud servers. Everything runs on your hardware via Ollama.
🛠️ Tech Stack
Backend:

Python
Flask & Flask-CORS
Ollama Python SDK
pyttsx3 (Text-to-Speech)
Frontend:

HTML5 / CSS3 / Vanilla JavaScript
Web Speech API (Voice Recognition)
Spline (3D Interactive Background)
⚙️ Prerequisites
Before running this project, make sure you have the following installed:

Python 3.8 or higher
Ollama: Install Ollama
Llama 3 Model: Open your terminal and pull the model:
ollama pull llama3
(Optional) Microphone: For using the voice input feature.