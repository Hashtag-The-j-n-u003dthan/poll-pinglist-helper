import { ApplicationCommandType, ApplicationIntegrationType, ContextMenuCommandBuilder, InteractionContextType, MessageFlags } from "discord.js"
import type { CommandModule } from "../commands.d.ts";

const name = "Ping poll pinglist!";
const retval: CommandModule<ContextMenuCommandBuilder> = {
    name: name,
    data: new ContextMenuCommandBuilder()
        .setName(name)
        .setType(ApplicationCommandType.Message)
        .setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
        .setContexts(InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel),
    async execute(interaction) {
        const poll = interaction.targetMessage.poll;
        if (poll === null) {
            await interaction.reply({
                "content": `that's not a poll :3`,
                "flags": MessageFlags.Ephemeral
            });
            return;
        }
        const firstAnswer = poll.answers.at(0);
        let extra = "";
        if (!firstAnswer) {
            await interaction.reply({
                "content": `this poll has no answers. seriously, how did you manage that? :sob::fire:`,
                "flags": MessageFlags.Ephemeral
            });
            return;
        } else if (poll.expiresAt && new Date(Date.now()) >= poll.expiresAt) {
            extra = "this poll expired make a new one\n"
        }
        const peeps = await firstAnswer.voters.fetch();
        const id_list = [...peeps.keys()];
        if (id_list.length === 0) {
            await interaction.reply({
                "content": "no-one has joined the pinglist yet :(",
                "flags": MessageFlags.Ephemeral
            });
            return;
        }
        const pings = id_list.map(id=>`<@${id}>`).join(' ')
        const text = `-# ${pings}
${extra}\`${pings}\`
\`\`\`${pings}\`\`\``;
        await interaction.reply(text);
    },
};
export default retval;