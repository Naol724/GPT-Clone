import db from '../../../../../db/db.config.js';

{
    const rows = await executeQuery(
        `SELECT id, role, content, created_at 
    FROM conversations 
    ORDER BY id DESC 
    LIMIT ${limit}`,
    );
    return rows;
};


export async function createConversationService(question) {
    if (!question.trim()) {
        const error = new Error('Question is required');
        error.status = 400;
        throw error;
    }

    // get recent conversations
    const historyRows = await getRecentConversationRows(5);

    // insert new conversation
    const [result] = await db.execute(
        'INSERT INTO conversations (content, role) VALUES (?, "user")',
        [question],
    );

    return {
        historyRows,
    };
}