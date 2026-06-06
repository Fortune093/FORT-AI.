import {
    saveChats,
    loadChats
}
from "./storage.js";

import {
    setupVoiceInput
}
from "./voice.js";

import {
    autoResize,
    playSendSound,
    initParticles
}
from "./effects.js";

import {
    createMessage,
    createLoader
}
from "./ui.js";

import {
    askAI
}
from "./api.js";

/* =========================
   ELEMENTS
========================= */

const sendBtn =
document.getElementById(
    "sendBtn"
);

const userInput =
document.getElementById(
    "userInput"
);

const chatBox =
document.querySelector(
    ".chat-box"
);

const micBtn =
document.getElementById(
    "micBtn"
);

const searchChat =
document.getElementById(
    "searchChat"
);

/* =========================
   MEMORY
========================= */

const messagesArray = [

    {
        role:"system",

        content:
        `
        You are FortAI,
        a futuristic AI assistant
        created by Fortune.

        Be smart,
        concise,
        futuristic,
        and helpful.
        `
    }

];

/* =========================
   EFFECTS
========================= */

autoResize(userInput);

setupVoiceInput(
    micBtn,
    userInput
);

initParticles();

/* =========================
   SEND MESSAGE
========================= */

async function sendMessage(){

    const message =
    userInput.value.trim();

    if(message === "")
    return;

    /* REMOVE WELCOME SCREEN */

    const welcomeScreen =
    document.querySelector(
        ".welcome-screen"
    );

    if(welcomeScreen){

        welcomeScreen.remove();

    }

    /* USER MESSAGE */

    const userMsg =
    createMessage(
        "user",
        message
    );

    chatBox.appendChild(
        userMsg
    );

    playSendSound();

    /* SAVE USER MESSAGE */

    messagesArray.push({

        role:"user",

        content:message

    });

    saveChats(messagesArray);

    /* CLEAR INPUT */

    userInput.value = "";

    userInput.style.height =
    "auto";

    /* AUTO SCROLL */

    chatBox.scrollTop =
    chatBox.scrollHeight;

    /* LOADER */

    const loader =
    createLoader();

    chatBox.appendChild(
        loader
    );

    try{

        const aiText =
        await askAI(
            messagesArray
        );

        loader.remove();

        /* AI MESSAGE */

        const aiMsg =
        createMessage(
            "ai",
            aiText
        );

        chatBox.appendChild(
            aiMsg
        );

        /* SAVE AI */

        messagesArray.push({

            role:"assistant",

            content:aiText

        });

        saveChats(messagesArray);

        chatBox.scrollTop =
        chatBox.scrollHeight;

    }

    catch(error){

        loader.innerHTML =
        error.message;

    }

}

/* =========================
   BUTTON
========================= */

sendBtn.addEventListener(

    "click",

    sendMessage

);

/* =========================
   ENTER KEY
========================= */

userInput.addEventListener(

    "keydown",

    (e) => {

        if(
            e.key === "Enter"
            &&
            !e.shiftKey
        ){

            e.preventDefault();

            sendMessage();

        }

    }

);

/* =========================
   SEARCH
========================= */

searchChat.addEventListener(

    "input",

    () => {

        const value =

        searchChat.value
        .toLowerCase();

        document

        .querySelectorAll(
            ".history-list p"
        )

        .forEach(chat => {

            chat.style.display =

            chat.textContent
            .toLowerCase()
            .includes(value)

            ? "block"
            : "none";

        });

    }

);

console.log(
    "FORTAI APP RUNNING 😭🔥"
);