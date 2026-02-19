const OPENAI_API_KEY = '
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'; // حط هنا مفتاح الـ API بتاعك
const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const MODEL = 'gpt-4o-mini';

function addMessage(text, isUser=false){
    const chatArea = document.getElementById('chatArea');
    const div = document.createElement('div');
    div.className = 'message ' + (isUser ? 'user' : 'bot');
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = text.replace(/\n/g,'<br>');
    div.appendChild(content);
    chatArea.appendChild(div);
    chatArea.scrollTop = chatArea.scrollHeight;
}

async function getOpenAIResponse(message){
    try{
        const res = await fetch(OPENAI_URL,{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: MODEL,
                messages:[
                    {role:'system', content:'أنت Quava AI، أجب على أي سؤال بالعربي الفصيح.'},
                    {role:'user', content:message}
                ],
                max_tokens:1000,
                temperature:0.7
            })
        });
        const data = await res.json();
        return data.choices[0].message.content;
    }catch(e){
        console.error(e);
        return '⚠️ حدث خطأ في الاتصال بـ OpenAI API.';
    }
}

async function sendMessage(){
    const input = document.getElementById('userInput');
    const question = input.value.trim();
    if(!question) return;
    addMessage(question, true);
    input.value='';
    document.getElementById('typingIndicator').style.display='block';
    const answer = await getOpenAIResponse(question);
    document.getElementById('typingIndicator').style.display='none';
    addMessage(answer);
}

document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('userInput').addEventListener('keypress',e=>{
    if(e.key==='Enter' && !e.shiftKey){
        e.preventDefault();
        sendMessage();
    }
});