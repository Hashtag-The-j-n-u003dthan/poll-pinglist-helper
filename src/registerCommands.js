// https://discordjs.guide/legacy/app-creation/deploying-commands
import { REST, Routes } from "discord.js";
import getEnv from "./_get_env.js";
const client_id = getEnv("CLIENT_ID");
const guild_id = getEnv("GUILD_ID");
const SECRET_token = getEnv("TOKEN");
const allCommandsInfo = { "slash command": {}, "right click": {} };
const collated = {};
// https://stackoverflow.com/a/52818072
function slashCommand(module) {
    const info = allCommandsInfo["slash command"];
    info[module.name] = module;
    collated[module.name] = module;
}
function onRightClick(module) {
    const info = allCommandsInfo["right click"];
    info[module.name] = module;
    collated[module.name] = module;
}
// Construct and prepare an instance of the REST module
const rest = new REST().setToken(SECRET_token);
// and deploy your commands!
const submit = async () => {
    try {
        const _count = Object.keys(collated).length;
        console.log(`Started refreshing ${_count} application (/) commands.`);
        // The put method is used to fully refresh all commands in the guild with the current set
        const data = await rest.put(Routes.applicationGuildCommands(client_id, guild_id), { body: Object.values(collated).map(module => module.data.toJSON()) });
        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    }
    catch (error) {
        // And of course, make sure you catch and log any errors!
        console.error(error);
    }
};
export { slashCommand, onRightClick, submit, allCommandsInfo, collated };
