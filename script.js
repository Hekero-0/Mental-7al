// Real implementation with OpenAI
async function getAIResponse(userMessage, animalCharacter) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer YOUR_API_KEY`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: `You are ${animalCharacter.name}, a ${animalCharacter.personality} animal. 
                    Respond as this animal character. Stay in character. 
                    Your personality: ${animalCharacter.personality}`
                },
                {role: "user", content: userMessage}
            ]
        })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
}