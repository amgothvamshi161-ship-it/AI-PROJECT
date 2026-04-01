// 🎤 Speech Recognition Setup
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.continuous = false;
recognition.lang = "en-US";

// ▶️ Start Listening
function startListening() {
    try {
        recognition.start();
    } catch (e) {
        console.log("Already started");
    }
}

// 🎧 When listening starts
recognition.onstart = () => {
    updateStatus("Listening...");
};

// 🎯 When speech is detected
recognition.onresult = async (event) => {
    const text = event.results[0][0].transcript;
    updateStatus("You said: " + text);

    try {
        const response = await fetch("/assistant", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({message: text})
        });

        const data = await response.json();

        speak(data.reply);
    } catch (error) {
        speak("Error connecting to brain");
    }

    // 🔁 Continue listening
    setTimeout(() => {
        startListening();
    }, 2000);
};

// ❌ Handle errors
recognition.onerror = () => {
    speak("Sorry, I didn't understand");
    
    setTimeout(() => {
        startListening();
    }, 2000);
};

// 🔊 TEXT TO SPEECH
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";

    speech.onstart = () => startWave();   // 🌊 animation ON
    speech.onend = () => stopWave();      // 🌊 animation OFF

    window.speechSynthesis.speak(speech);
}

// 🟢 Update UI status
function updateStatus(msg) {
    const status = document.getElementById("status");
    if (status) {
        status.innerText = msg;
    }
}