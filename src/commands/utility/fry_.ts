import { ApplicationIntegrationType, InteractionContextType, MessageFlags, SlashCommandBuilder } from "discord.js"
import type { CommandModule } from "../../commands.d.ts";

const name = "__frying_pan__";

const immediateResponse = {
    content: "https://discord.com/channels/993132235995762759/993132236893339785/1537866712307732563",
    withResponse: true,
};

const execute: CommandModule<SlashCommandBuilder>['execute'] = async (interaction, response) => {
    if (!response) {
        return;
    }
    await interaction.followUp({ content: `["girls hitting me with a frying pan\\n>~<" - nova](https://discord.com/channels/1203527044957208596/1292568071512260741/1538575942941802538)`, flags: MessageFlags.Ephemeral });
    await interaction.editReply(`${immediateResponse.content}\n(are you into it or something :3)`);
};

const retval: CommandModule<SlashCommandBuilder> = {
    name: name,
    data: new SlashCommandBuilder()
        .setName(name)
        .setDescription("i'm SO FRIED :smob:")
                .setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
                .setContexts(InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel),
    immediateResponse: immediateResponse,
    execute: execute
};
export default retval;