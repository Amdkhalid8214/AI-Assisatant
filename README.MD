# 🤖 Igris AI Assistant

A sleek, fully local AI assistant powered by Ollama and Llama 3, built for a fast, immersive, and privacy-first chat experience.

Igris combines a modern glassmorphism interface, an interactive 3D Spline background, conversational memory, and seamless voice interaction to create a premium AI chatbot that runs entirely on your own machine—no cloud, no subscriptions, no data leaving your device.

**Tech:** Python • Flask • Ollama • Llama 3 • JavaScript

---

# ✨ Features

### 🧠 Context-Aware Conversations

Igris remembers the flow of your conversation, allowing for more natural, intelligent, and human-like responses instead of starting fresh every message.

### 🎙️ Voice Input (Speech-to-Text)

Talk directly to Igris using your microphone through the browser’s Web Speech API.

* Hands-free interaction
* Real-time speech recognition
* No extra software required

### 🔊 Voice Output (Text-to-Speech)

Igris can speak its responses aloud using `pyttsx3`, running in a separate thread so the interface never freezes or lags.

* Fast, responsive playback
* Non-blocking UI
* Great for accessibility and multitasking

### 🌌 Immersive 3D Interface

A stylish glassmorphism design layered over an interactive Spline-powered 3D background creates a polished, futuristic feel.

* Smooth animations
* Interactive 3D visuals
* Responsive layout for different screen sizes

### ⏳ Animated Typing Indicator

While the AI is generating a response, users see a clean animated typing indicator with bouncing dots, making the interaction feel more alive and conversational.

### 🔒 Fully Local & Private

Everything runs directly on your computer through Ollama.

* No cloud APIs
* No external servers
* No conversation data stored online
* Complete privacy and control

---

# 🛠️ Tech Stack

## Backend

* Python 3
* Flask
* Flask-CORS
* Ollama Python SDK
* pyttsx3

## Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* Web Speech API
* Spline 3D Scene

---

# ⚙️ Prerequisites

Before running Igris, make sure you have:

* Python 3.8+
* Ollama installed
* The Llama 3 model downloaded
* (Optional) A microphone for voice input

Install the model:

```bash
ollama pull llama3
```

---

# 🚀 Why Igris?

Most AI chat apps rely on cloud APIs, subscriptions, and sending your data somewhere else. Igris flips that idea on its head.

With Igris, you get:

* A private AI assistant that runs entirely offline
* A beautiful, premium-looking interface
* Natural voice interaction
* Fast local responses powered by your own hardware

It is essentially your own Jarvis-style assistant—minus the billion-dollar lab and the tendency to accidentally launch missiles.

---

# 📸 Highlights

* Modern glass UI
* Interactive 3D background
* Memory-enabled conversations
* Voice in + voice out
* 100% local execution
* Smooth and responsive experience

---

# 🔮 Possible Future Improvements

* Multi-model support (Llama 3, Mistral, Gemma, Phi)
* Chat history saving and export
* Theme switching (dark/light/custom)
* Wake-word support
* File upload and document Q&A
* Streaming responses
* Mobile-friendly layout improvements
* Docker deployment
* User profiles and settings
* Custom voice selection
