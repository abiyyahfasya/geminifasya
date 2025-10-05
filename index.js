
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

import 'dotenv/config';


const app = express();
const ai = new GoogleGenAI({});


app.use(cors());
// app.use(multer());
app.use(express.json());


app.post(
  '/chat', // http://localhost:[PORT]/chat
  async (req, res) => {
    const { body } = req;
    const { prompt } = body;

    // guard clause -- satpam
    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({
        message: "Prompt harus diisi dan berupa string!",
        data: null,
        success: false
      });
      return;
    }

    try {
      const aiResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            parts: [
              { text: prompt }
            ]
          }
        ]
      });

      res.status(200).json({
        success: true,
        data: aiResponse.text,
        message: "Berhasil ditanggapi oleh Google Gemini Flash!"
      });
    } catch (e) {
      console.log(e);
      res.status(500).json({
        success: false,
        data: null,
        message: e.message || "Ada masalah di server gan!"
      })
    }
  }
);

app.listen(3000, () => {
  console.log("Server berhasil dijalankan");
});
