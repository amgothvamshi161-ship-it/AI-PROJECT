// 🚀 AUTO START JARVIS
window.onload = () => {
    console.log("Jarvis starting...");

    // small delay to ensure everything loads
    setTimeout(() => {
        speak("Hello BOSS, I am Jarvis. How can I help you?");
        
        // start listening after greeting
        setTimeout(() => {
            startListening();
        }, 3000);

    }, 1000);
};