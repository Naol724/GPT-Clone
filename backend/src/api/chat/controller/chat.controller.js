import { createConversationService } from '../service/chat.service.js';
import { GoogleGenAI } from '@google/genai'; // Ensure this matches your specific SDK package name

// 1. Configuration & Model Fallback
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-lite';

// 2. Initialize the Gemini Client securely
const createGeminiClient = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY environment variable is required');
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

// 3. Controller to handle creating a new conversation/message
export async function createConversationController(req, res) {
    try {
        const { question } = req.body;

        // Pass the question to the service layer to save to the database and fetch history
        const result = await createConversationService(question);

        // TODO: Use the createGeminiClient() here if you need to fetch a live AI response 
        // before sending the final data back to the client.

        res.status(201).json({
            success: true,
            message: 'Conversation created successfully',
            data: result
        });
    } catch (error) {
        throw error;
    }
}

// 4. Controller to retrieve all conversation histories
export async function getConversationsController(req, res) {
    try {
        res.send('get conversations api');
    } catch (error) {
        throw error;
    }
}