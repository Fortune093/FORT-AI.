export function createMessage(
    role,
    content
){

    const wrapper =
    document.createElement("div");

    wrapper.classList.add(
        "message-wrapper"
    );

    const avatar =
    document.createElement("div");

    avatar.classList.add(
        "avatar"
    );

    if(role === "ai"){

        avatar.classList.add(
            "ai-avatar"
        );

        avatar.textContent = "AI";

    }

    else{

        avatar.classList.add(
            "user-avatar"
        );

        avatar.textContent = "F";

    }

    const msg =
    document.createElement("div");

    msg.classList.add(
        "message",
        role
    );

    msg.innerHTML =
    marked.parse(content);

    wrapper.appendChild(
        avatar
    );

    wrapper.appendChild(
        msg
    );

    return wrapper;

}

/* LOADER */

export function createLoader(){

    const loader =
    document.createElement("div");

    loader.classList.add(
        "message",
        "ai"
    );

    loader.innerHTML =

    `
    <div class="typing-loader">

        <span></span>
        <span></span>
        <span></span>

    </div>
    `;

    return loader;

}