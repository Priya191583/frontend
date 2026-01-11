import { translateText } from "./api.js";

let recognition;

window.startVoiceInput = function () {
  const status = document.getElementById("voiceStatus");

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    status.innerText = "❌ Voice input not supported in this browser";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "hi-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.start();
  status.innerText = "🎙️ Listening... Speak now";

  recognition.onresult = function (event) {
    const speechText = event.results[0][0].transcript;
    document.getElementById("inputText").value = speechText;
    status.innerText = "✅ Voice captured";
  };

  recognition.onerror = function (event) {
    status.innerText = "❌ Mic error: " + event.error;
  };

  recognition.onend = function () {
    console.log("Voice recognition stopped");
  };
};

window.handleTranslate = async function () {
  const text = document.getElementById("inputText").value;
  const language = document.getElementById("language").value;
  const output = document.getElementById("outputText");

  if (!text) {
    alert("Please enter text");
    return;
  }

  output.innerText = "Translating...";

  try {
    const result = await translateText({
      text: text,
      language: language
    });

    output.innerText =
      "Hindi: " + result.hindi + "\nEnglish: " + result.english;

  } catch (error) {
    output.innerText = "Error: Backend not responding";
  }
};
window.speakOutput = function () {
  const outputText = document.getElementById("outputText").innerText;

  if (!outputText || outputText === "---") {
    alert("No output to speak");
    return;
  }

  if (!("speechSynthesis" in window)) {
    alert("Text-to-Speech not supported in this browser");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(outputText);
  utterance.lang = "hi-IN"; // Hindi/Indian English works best
  utterance.rate = 1;
  utterance.pitch = 1;

  window.speechSynthesis.cancel(); // stop previous speech
  window.speechSynthesis.speak(utterance);
};
