module.exports = (client) => {
    client.on('messageCreate', (message) => {
        if (message.author.bot) return;

        const prefix = '!'; // Define o prefixo dos comandos
        if (!message.content.startsWith(prefix)) return;

        const args = message.content.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = client.commands.get(commandName);
        if (!command) return;

        try {
            command.execute(message, args);
        } catch (error) {
            console.error(error);
            message.reply('Houve um erro ao executar esse comando!');
        }
    });
};
