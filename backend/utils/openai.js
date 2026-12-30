import "dotenv/config";

const getOpenAIAPIResponse = async(message)=>{
    const options = {
        method : "POST",
        headers : {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body : JSON.stringify({
            model: "gpt-6-luna",
            messages : [
                {
                    role : "user",
                    content : message
                }
            ]
        })
    };

    try{
        const response =  await fetch ("https://api.openai.com/v1/chat/completions", options);
        const data = await response.json();
       // console.log(data.choices);
        // console.log("API status:", response.status);
        // console.log("API response:", data);
        return data.choices[0].message.content;  //reply
    }catch(err){
        console.log(err);
        throw err;
    }
}

export default getOpenAIAPIResponse; 