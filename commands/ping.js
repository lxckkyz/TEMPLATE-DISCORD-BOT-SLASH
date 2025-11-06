module.exports = {
    name: 'ping',
    description: 'Responde com pong!',
    execute(message, args) {
        message.reply('pong');
    },
};
