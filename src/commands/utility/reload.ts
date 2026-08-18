// ReferenceError: require is not defined
// idk how to fix
// so whatever
// __reload__ gone

/* 
reload.data = (reload.data as SlashCommandBuilder).addStringOption((option) => { return option
        .setName('command')
        .setDescription('The command to reload.')
        .setRequired(true)
        .setChoices(...Object.keys(collated).map(s => ({"name": s, "value": s})))
    })*/



// import { MessageFlags, SlashCommandBuilder } from "discord.js"

// import { collated, allCommandsInfo } from "../../registerCommands.js";

// import type { CommandModule } from "../../commands.d.ts";
// import type { SharedSlashCommand } from "discord.js"

// const name = "__reload__";
// const retval: CommandModule<SharedSlashCommand> = {
//     name: name,
//     data: new SlashCommandBuilder()
//         .setName(name)
//         .setDescription('Reload a command.'), // Will be updated with options on registration
//     async execute(interaction) {

//         const name = interaction.options.getString("command");

//         if (interaction.user.id !== "1003938403563352146") {
//             await interaction.reply({
//                 "content": "please dont <:smob:1452831996266151979> youre gonna break it 3:",
//                 "flags": MessageFlags.Ephemeral
//             });
//             return;
//         } else if (!name) {
//             await interaction.reply("no command specified? I thought that was impossible tbh");
//             return;
//         } else if (name === "reload") {
//             await interaction.reply("nuh uh");
//             return;
//         }

//         const command = collated[name]
//         if (!command) {
//             await interaction.reply("Invalid option??? I thought that was impossible tbh");
//             return;
//         }
//         let reply = `Reloading command ${name}... (relative path ${command.file})`
//         await interaction.reply(reply);

//         try {
//             const newCommand: CommandModule<any> = require(command.file);
//             collated[name] = newCommand;
//             allCommandsInfo[newCommand.type][name] = newCommand
//             reply += "\nReloaded!"
//             await interaction.editReply(reply);
//         } catch (error) {
//             console.log(error);
//             await interaction.followUp({
//                 content: "```js\n"+error+"```",
//                 flags: MessageFlags.Ephemeral
//             });
//         }
//     }
// };
// export default retval;