$(document).ready(function () {
    const envelope = $("#envelope");
    const btn_open = $("#open");
    const btn_reset = $("#reset");
    const synth = window.speechSynthesis;

    function open() {
        envelope.addClass("open").removeClass("close");
        setTimeout(() => {
            const text = $(".message").text();
            speak(text);
        }, 1500);
    }

    function close() {
        envelope.addClass("close").removeClass("open");
        synth.cancel();
    }

    function speak(text) {
        synth.cancel();
        const msg = new SpeechSynthesisUtterance(text);
        const voices = synth.getVoices();
    
        msg.voice = voices.find(v => v.name.includes("Google UK English Male") || v.name.includes("Natural")) || voices[0];
        
        msg.pitch = 0.95; 
        msg.rate = 0.78; 
        msg.volume = 1;

        synth.speak(msg);
    }

    btn_open.click(open);
    btn_reset.click(close);


    setInterval(() => {
        const heart = $('<div class="heart-particle">❤️</div>').css({
            left: Math.random() * 100 + "vw",
            fontSize: (Math.random() * 20 + 10) + "px",
            color: "#ff4d6d"
        });
        $("body").append(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 450);
});