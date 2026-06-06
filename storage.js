/* SAVE CHATS */

export function saveChats(messagesArray){

    localStorage.setItem(

        "fortai_chats",

        JSON.stringify(messagesArray)

    );

}

/* LOAD CHATS */

export function loadChats(){

    return JSON.parse(

        localStorage.getItem(
            "fortai_chats"
        )

    ) || [];

}