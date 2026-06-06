export function setupVoiceInput(
    micBtn,
    userInput
){

    const recognition =
    new webkitSpeechRecognition();

    recognition.continuous =
    false;

    recognition.lang =
    "en-US";

    micBtn.addEventListener(

        "click",

        () => {

            recognition.start();

        }

    );

    recognition.onresult =
    function(event){

        const transcript =

        event.results[0][0]
        .transcript;

        userInput.value =
        transcript;

    };

}