import express from 'express';

const chatRouter = express.Router();

// /api/chat/conversations

chatRouter.post('/conversations', (req, res) => {
    res.send('conversations api post');
});

chatRouter.get('/conversations', (req, res) => {
    res.send('conversations api get');
});

export default chatRouter;