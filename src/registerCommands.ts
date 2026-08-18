// https://discordjs.guide/legacy/app-creation/deploying-commands

import { ContextMenuCommandBuilder, REST, Routes, SharedSlashCommand } from "discord.js";
import getEnv from "./_get_env.js";
import type { AnyBuilder, CommandModule } from "./commands.d.ts";

const client_id = getEnv("CLIENT_ID")
const guild_id = getEnv("GUILD_ID");
const SECRET_token = getEnv("TOKEN");

type CommandInfo<Builder extends AnyBuilder> = {[key: string]: CommandModule<Builder>};
type AllCommandInfo = {
    "slash command": CommandInfo<SharedSlashCommand>;
    "right click": CommandInfo<ContextMenuCommandBuilder>;
};
const allCommandsInfo: AllCommandInfo = {"slash command": {}, "right click": {}};
const collated: CommandInfo<AnyBuilder> = {}
// https://stackoverflow.com/a/52818072
function slashCommand(module: CommandModule<SharedSlashCommand>) {
    const info = allCommandsInfo["slash command"];
    info[module.name] = module;
    collated[module.name] = module;
}
function onRightClick(module: CommandModule<ContextMenuCommandBuilder>) {
    const info = allCommandsInfo["right click"];
    info[module.name] = module;
    collated[module.name] = module;
}

// Construct and prepare an instance of the REST module
const rest = new REST().setToken(SECRET_token);

// and deploy your commands!
const submit = async () => {
    try {
        const _count = Object.keys(collated).length
        console.log(`Started refreshing ${_count} application (/) commands.`);
        // The put method is used to fully refresh all commands in the guild with the current set
        const data = await rest.put(
            Routes.applicationGuildCommands(client_id, guild_id),
            { body: Object.values(collated).map(module=>module.data.toJSON()) },
        ) as Array<any>;
        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        // And of course, make sure you catch and log any errors!
        console.error(error);
    }
};

export { slashCommand, onRightClick, submit, allCommandsInfo, collated };
export type { CommandInfo, AllCommandInfo };