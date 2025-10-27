require('dotenv').config();

module.exports = {
    // Discord Bot Token
    DISCORD_TOKEN: process.env.DISCORD_TOKEN,
    
    // Gemini API Key
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    
    // Bot Configuration
    BOT_PREFIX: '',
    BOT_STATUS: 'Siap bantuin knowledgemu! 📚✨',
    
    // Subjects mapping
    SUBJECTS: {
        'matematika': ['math', 'mtk', 'matematika', 'hitung'],
        'ipa': ['ipa', 'fisika', 'kimia', 'biologi', 'sains'],
        'ips': ['ips', 'sejarah', 'geografi', 'ekonomi', 'sosial'],
        'bahasa': ['bahasa', 'indonesia', 'inggris', 'sastra'],
        'ppkn': ['ppkn', 'pkn', 'pancasila', 'kewarganegaraan']
    },
    
    // Gemini Model Configuration
    GEMINI_CONFIG: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
    }
};