// import { SlashCommandBuilder } from "discord.js"
// import type { CommandModule } from "../../commands.d.ts";

// const name = "__user__";
// const retval: CommandModule<SlashCommandBuilder> = {
//     name: name,
//     data: new SlashCommandBuilder()
//         .setName(name)
//         .setDescription('who are you :3'),
//     immediateResponse: "searching for you :3",
//     async execute(interaction) {
//         // interaction.user is the object representing the User who ran the command
//         // interaction.member is the GuildMember object, which represents the user in the specific guild
//         interaction.editReply(`searching for you :3 <@${interaction.user.id}>`);
//         interaction.followUp(`user:
// \`\`\`json
// ${JSON.stringify(interaction.user)}
// \`\`\`
// member:
// \`\`\`json
// ${JSON.stringify(interaction.member)}
// \`\`\``);
//     },
// };
// export default retval;