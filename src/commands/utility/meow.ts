import { ApplicationIntegrationType, InteractionContextType, SlashCommandBuilder } from "discord.js"
import type { CommandModule } from "../../commands.d.ts";

const name = "meow";
const retval: CommandModule<SlashCommandBuilder> = {
    name: name,
    data: new SlashCommandBuilder()
        .setName(name)
        .setDescription('Replies with meow mrrp nya :3')
        .setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
        .setContexts(InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel),
    immediateResponse: ":ping_pong: seen, responding...",
    async execute(interaction) {
        const reply = await interaction.editReply(":ping_pong: seen, responded\n`meow mrrp nya :3`");
        await reply.react('\u{1f408}');
    },
};
export default retval;