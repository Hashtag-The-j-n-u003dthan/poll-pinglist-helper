import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { collated, allCommandsInfo } from "../../registerCommands.js";
const name = "__reload__";
const retval = {
    name: name,
    type: "slash command",
    file: "./commands/utility/reload.js",
    data: new SlashCommandBuilder()
        .setName(name)
        .setDescription('Reload a command.'), // Will be updated with options on registration
    async execute(interaction) {
        const name = interaction.options.getString("command");
        if (interaction.user.id !== "1003938403563352146") {
            await interaction.reply({
                "content": "cutie please dont <:smob:1452831996266151979> youre gonna break it 3:",
                "flags": MessageFlags.Ephemeral
            });
            return;
        }
        else if (!name) {
            await interaction.reply("no command specified? I thought that was impossible tbh");
            return;
        }
        else if (name === "reload") {
            await interaction.reply("nuh uh");
            return;
        }
        const command = collated[name];
        if (!command) {
            await interaction.reply("Invalid option??? I thought that was impossible tbh");
            return;
        }
        let reply = `Reloading command ${name}... (relative path ${command.file})`;
        await interaction.reply(reply);
        try {
            const newCommand = require(command.file);
            collated[name] = newCommand;
            allCommandsInfo[newCommand.type][name] = newCommand;
            reply += "\nReloaded!";
            await interaction.editReply(reply);
        }
        catch (error) {
            console.log(error);
            await interaction.followUp({
                content: "```js" + error + "```",
                flags: MessageFlags.Ephemeral
            });
        }
    }
};
export default retval;
