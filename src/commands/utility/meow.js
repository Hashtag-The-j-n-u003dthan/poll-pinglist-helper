import { SlashCommandBuilder } from "discord.js";
const name = "meow";
const retval = {
    name: name,
    data: new SlashCommandBuilder()
        .setName(name)
        .setDescription('Replies with meow mrrp nya :3'),
    immediateResponse: ":ping_pong: seen, responding...",
    async execute(interaction) {
        const reply = await interaction.editReply(":ping_pong: seen, responded\n`meow mrrp nya :3`");
        await reply.react('\u{1f408}');
    },
};
export default retval;
