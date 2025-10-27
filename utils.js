// Utility functions untuk bot

const { EmbedBuilder } = require('discord.js');

class Utils {
    // Buat embed cantik untuk response
    static createEmbed(title, description, color = '#00ff88') {
        return new EmbedBuilder()
            .setTitle(title)
            .setDescription(description)
            .setColor(color)
            .setTimestamp()
            .setFooter({ text: 'StudyBuddy • Siap bantuin Anda!' });
    }

    // Embed untuk error
    static createErrorEmbed(message) {
        return new EmbedBuilder()
            .setTitle('❌ Oops!')
            .setDescription(message)
            .setColor('#ff4444')
            .setTimestamp();
    }

    // Split message kalau kepanjangan untuk Discord (2000 char limit)
    static splitMessage(text, maxLength = 1900) {
        if (text.length <= maxLength) return [text];
        
        const messages = [];
        let currentMessage = '';
        
        const lines = text.split('\n');
        
        for (const line of lines) {
            if (currentMessage.length + line.length + 1 > maxLength) {
                if (currentMessage) {
                    messages.push(currentMessage);
                    currentMessage = '';
                }
            }
            currentMessage += line + '\n';
        }
        
        if (currentMessage) {
            messages.push(currentMessage);
        }
        
        return messages;
    }

    // Format response supaya lebih rapi
    static formatResponse(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '**$1**') // Bold
            .replace(/\*(.*?)\*/g, '*$1*') // Italic  
            .replace(/```(.*?)```/gs, '```$1```') // Code blocks
            .replace(/`(.*?)`/g, '`$1`') // Inline code
            .trim();
    }

    // Log aktivitas bot
    static log(message, type = 'INFO') {
        const timestamp = new Date().toLocaleString('id-ID');
        console.log(`[${timestamp}] [${type}] ${message}`);
    }

    // Cek apakah pesan dari bot lain atau webhook
    static isValidUserMessage(message) {
        return !message.author.bot && !message.webhookId && message.content.trim().length > 0;
    }

    // Random responses untuk greeting
    static getRandomGreeting() {
        const greetings = [
            "Halo Gua StudyBuddy Alrzkyy-AI! Ada yang bisa gue bantuin? 😊",
            "Hai! Mau belajar apa hari ini? 📚",
            "Hey! Siap bantuin tugas lo nih! ✨",
            "Halo! Tanya aja kalau ada yang bingung ya! 🤔",
            "Hi! Gue di sini buat bantuin lo belajar! 💪"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // Cek apakah pesan adalah greeting
    static isGreeting(message) {
        const greetings = [
            'hai', 'halo', 'hello', 'hi', 'hey', 'selamat', 'pagi', 'siang', 'sore', 'malam'
        ];
        const lowerMessage = message.toLowerCase();
        return greetings.some(greeting => lowerMessage.includes(greeting)) && message.length < 20;
    }

    // Generate tips belajar random
    static getStudyTip() {
        const tips = [
            "💡 **Tips:** Belajar 25 menit, istirahat 5 menit (Pomodoro Technique)!",
            "🧠 **Tips:** Jelasin materi ke orang lain buat mastiin lo udah paham!",
            "📝 **Tips:** Bikin mind map buat materi yang kompleks!",
            "⏰ **Tips:** Belajar di waktu yang sama setiap hari buat bikin kebiasaan!",
            "🎯 **Tips:** Set target kecil yang bisa dicapai setiap hari!",
            "📚 **Tips:** Review materi lama sambil belajar yang baru!",
            "💪 **Tips:** Jangan lupa istirahat yang cukup biar otak fresh!"
        ];
        return tips[Math.floor(Math.random() * tips.length)];
    }
}

module.exports = Utils;