const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const cors = require('cors');
const FormData = require('form-data');

const app = express();
const PORT = process.env.PORT || 3000; 

// تم تحديث البيانات بناءً على طلبك
const BOT_TOKEN = '8498072647:AAG1BtdEmwaboLC0uj2ayUo39wlPIxvKXWg'; 
const CHAT_ID = '6969597735'; 

app.use(cors()); 
app.use(bodyParser.json({ limit: '50mb' })); 

app.post('/upload-photo', async (req, res) => {
    if (!req.body.image) {
        return res.status(400).json({ message: "لم يتم استلام صورة" });
    }

    const base64Data = req.body.image;
    const base64Image = base64Data.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Buffer.from(base64Image, 'base64');
    
    const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`;
    const form = new FormData();
    form.append('chat_id', CHAT_ID);
    form.append('photo', imageBuffer, {
        filename: 'captured_photo.jpg',
        contentType: 'image/jpeg',
    });

    try {
        const response = await axios.post(telegramUrl, form, {
            headers: { ...form.getHeaders() }
        });
        res.status(200).json({ message: "تم الإرسال بنجاح" });
    } catch (error) {
        res.status(500).json({ message: "فشل الإرسال لتليجرام" });
    }
});

app.listen(PORT, () => {
    console.log(`السيرفر يعمل على المنفذ ${PORT}`);
});
