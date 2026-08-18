import { MessageFlags } from "discord.js"

import type { Interaction, CacheType, InteractionResponse, BooleanCache } from "discord.js";
import type { AllCommandInfo } from "./registerCommands.js";
import type { ExecuteType, AnyBuilder } from "./commands.js";

export default (commandsInfo: AllCommandInfo) => async (interaction: Interaction<CacheType>) => {
    let command;
    let commandName;
    let commandInfo;
    if (interaction.isMessageContextMenuCommand()) {
        commandInfo = commandsInfo['right click'];
        commandName = interaction.commandName;
        command = commandInfo[commandName];
        if (!command) {
            console.error(`No right-click command matching ${commandName} was found.`);
            return;
        }
    } else if (interaction.isChatInputCommand()) {
        commandInfo = commandsInfo['slash command'];
        commandName = interaction.commandName;
        command = commandInfo[commandName];
        if (!command) {
            console.error(`No slash command matching ${commandName} was found.`);
            return;
        }
    } else {
        return;
    }
    console.log(`${interaction.user.displayName} ran /${commandName}`);

    const execute = command.execute as ExecuteType<AnyBuilder>;
    let response: InteractionResponse<BooleanCache<CacheType>> | null = null;
    const requireDevChannel = command.name[0] === "_";
    if (requireDevChannel && interaction.channel && interaction.channel.id !== "1383688612557885501") {
        await interaction.reply({ content: 'dev-only command :3\n#meow-danger-zone', flags: MessageFlags.Ephemeral });
        return;
    } else if (command.immediateResponse) {
        response = await interaction.reply(command.immediateResponse);
    }

    try {
        await execute(interaction, response);
    } catch (error) {
        console.error("Ran", commandName, "got", error);
        console.error("=".repeat(100))
        console.error("Following up!")
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: 'this bot brain got errored and forgot how to think 3:\nplease tell clover so they can help improve the brain :3', flags: MessageFlags.Ephemeral });
        } else {
            await interaction.reply({ content: 'this bot brain got errored and forgot how to talk 3:\nplease tell clover so they can help improve the brain :3', flags: MessageFlags.Ephemeral });
        }
    }
    if (interaction.replied) {

    } else if (interaction.deferred) {
        await interaction.followUp({ content: 'the bot stopped thinking unexpectedly >w<', flags: MessageFlags.Ephemeral });
    } else {
        await interaction.reply({ content: 'the bot said nothing unexpectedly 3:', flags: MessageFlags.Ephemeral });
    }
};