const express = require('express');
const nlp = require('compromise');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

app.post('/chat',(req, res)=>{
    const userMessage = req.body.message;
    const response = getChatbotResponse(userMessage);
});

function getChatbotResponse(message){
    let doc = nlp(message);
    if(doc.has('time')){
        return "Saya tidak tahu waktu saat ini, tetapi Anda bisa mengeceknya di jam Anda.";
    }

    if (doc.match('hello')){
        return "Halo! Ada yang bisa saya bantu?";
    }

    return "Maaf, saya tidak mengerti. Bisa diulangi?";
}

app.listen(port,()=>{
    console.log(`Server berjalan di http://localhost:${port}`);
});