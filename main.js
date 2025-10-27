const { Client, GatewayIntentBits, ActivityType, EmbedBuilder } = require('discord.js');
const config = require('./config');
const GeminiService = require('./geminiService');
const Utils = require('./utils');

class StudyBuddyBot {
    constructor() {
        // Initialize Discord client
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.DirectMessages
            ]
        });
        
        // Initialize Gemini service
        this.gemini = new GeminiService();
        
        // Setup event handlers
        this.setupEventHandlers();
    }

    setupEventHandlers() {
        // Bot ready event
        this.client.once('ready', () => {
            Utils.log(`Bot logged in as ${this.client.user.tag}!`);
            
            // Set bot status
            this.client.user.setPresence({
                activities: [{
                    name: config.BOT_STATUS,
                    type: ActivityType.Custom
                }],
                status: 'online'
            });
            
            Utils.log('StudyBuddy is ready to help! 🤖📚');
        });

        // Message event handler
        this.client.on('messageCreate', async (message) => {
            await this.handleMessage(message);
        });

        // Error handler
        this.client.on('error', (error) => {
            Utils.log(`Discord client error: ${error.message}`, 'ERROR');
        });
    }

    async handleMessage(message) {
        // Skip jika bukan pesan valid dari user
        if (!Utils.isValidUserMessage(message)) return;

        // Skip jika bot di-mention tapi gak ada content
        const botMentioned = message.mentions.has(this.client.user);
        let messageContent = message.content;

        // Hapus mention dari message content
        if (botMentioned) {
            messageContent = messageContent.replace(`<@${this.client.user.id}>`, '').trim();
        }

        // Cek apakah message kosong setelah hapus mention
        if (!messageContent && botMentioned) {
            await message.reply(Utils.getRandomGreeting());
            return;
        }

        // Skip jika gak di-mention dan bukan DM
        if (!botMentioned && message.channel.type !== 1) { // 1 = DM channel type
            return;
        }

        try {
            // Show typing indicator
            await message.channel.sendTyping();

            Utils.log(`Processing message from ${message.author.tag}: ${messageContent.substring(0, 50)}...`);

            // Handle greeting
            if (Utils.isGreeting(messageContent)) {
                const greeting = Utils.getRandomGreeting();
                const tip = Utils.getStudyTip();
                
                const embed = Utils.createEmbed(
                    "👋 Halo!",
                    `${greeting}\n\n${tip}\n\n📝 **Bisa bantuin lo dengan:**\n• Matematika\n• IPA (Fisika, Kimia, Biologi)\n• IPS (Sejarah, Geografi, Ekonomi)\n• Bahasa Indonesia & Inggris\n• PPKn\n• Rangkuman materi\n• Ngobrol santai tentang anime, game, teknologi\n\nLangsung aja tanya, gak perlu pake command! 😊`
                );
                
                await message.reply({ embeds: [embed] });
                return;
            }

            // Detect question type
            const questionType = this.gemini.detectQuestionType(messageContent);
            Utils.log(`Question type: ${questionType.type} (${questionType.subject || 'N/A'})`);

            // Generate response using Gemini
            const response = await this.gemini.generateResponse(messageContent, questionType);

            // Format response
            const formattedResponse = Utils.formatResponse(response);

            // Split jika kepanjangan
            const messageParts = Utils.splitMessage(formattedResponse);

            // Send response(s)
            for (let i = 0; i < messageParts.length; i++) {
                if (i === 0) {
                    await message.reply(messageParts[i]);
                } else {
                    await message.channel.send(messageParts[i]);
                }
                
                // Small delay between messages
                if (i < messageParts.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
            }

            Utils.log(`Response sent successfully to ${message.author.tag}`);

        } catch (error) {
            Utils.log(`Error handling message: ${error.message}`, 'ERROR');
            
            const errorEmbed = Utils.createErrorEmbed(
                "Maaf, ada error nih 😅\n\nMungkin server lagi sibuk atau ada masalah dengan koneksi. Coba lagi dalam beberapa saat ya!"
            );
            
            try {
                await message.reply({ embeds: [errorEmbed] });
            } catch (replyError) {
                Utils.log(`Failed to send error message: ${replyError.message}`, 'ERROR');
            }
        }
    }

    // Start the bot
    async start() {
        try {
            Utils.log('Starting StudyBuddy bot...');
            await this.client.login(config.DISCORD_TOKEN);
        } catch (error) {
            Utils.log(`Failed to start bot: ${error.message}`, 'ERROR');
            process.exit(1);
        }
    }

    // Graceful shutdown
    async shutdown() {
        Utils.log('Shutting down bot...');
        await this.client.destroy();
        process.exit(0);
    }
}

// Handle process termination
process.on('SIGINT', async () => {
    Utils.log('Received SIGINT, shutting down gracefully...');
    if (bot) {
        await bot.shutdown();
    }
});

process.on('SIGTERM', async () => {
    Utils.log('Received SIGTERM, shutting down gracefully...');
    if (bot) {
        await bot.shutdown();
    }
});

// Initialize and start bot
const bot = new StudyBuddyBot();
bot.start();