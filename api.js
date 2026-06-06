export async function askAI(
    messagesArray
){

    const response =
    await fetch(

        "https://openrouter.ai/api/v1/chat/completions",

        {

            method:"POST",

            headers:{

                "Authorization":
               "Bearer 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",

                "Content-Type":
                "application/json"

            },

            body:JSON.stringify({

                model:
                "openai/gpt-3.5-turbo",

                messages:
                messagesArray

            })

        }

    );

    const data =
    await response.json();

    console.log(data);

    if(data.error){

        throw new Error(
            data.error.message
        );

    }

    return data.choices[0]
    .message.content;

}