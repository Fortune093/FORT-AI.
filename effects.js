export function autoResize(
    userInput
){

    userInput.addEventListener(

        "input",

        () => {

            userInput.style.height =
            "auto";

            userInput.style.height =

            userInput.scrollHeight
            + "px";

        }

    );

}

/* SOUND */

export function playSendSound(){

    const sendSound =
    document.getElementById(
        "sendSound"
    );

    sendSound.play();

}

/* PARTICLES */

export function initParticles(){

    particlesJS(

        "particles-js",

        {

            particles:{

                number:{
                    value:50
                },

                size:{
                    value:3
                },

                move:{
                    speed:1
                },

                line_linked:{
                    enable:true
                }

            }

        }

    );

}