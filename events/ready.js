const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

require('dotenv').config()

const TOKEN = process.env.TOKEN;

module.exports = (client) => {
    client.once('clientReady', async () => {
        console.log('Bot está online!');

        // Registrar slash commands
        const slashCommands = [];
        const slashCommandsPath = path.join(__dirname, '../slashCommands');
        const slashCommandFiles = fs.readdirSync(slashCommandsPath).filter(file => file.endsWith('.js'));

        for (const file of slashCommandFiles) {
            const filePath = path.join(slashCommandsPath, file);
            const slashCommand = require(filePath);
            slashCommands.push(slashCommand.data.toJSON());
        }

        const rest = new REST({ version: '10' }).setToken(TOKEN);

        try {
            console.log('Registrando slash commands...');

            // Para comandos globais (leva até 1 hora para aparecer)
            await rest.put(
                Routes.applicationCommands(client.user.id),
                { body: slashCommands },
            );

            console.log('Slash commands registrados com sucesso!');
        } catch (error) {
            console.error(error);
        }
    });
};
