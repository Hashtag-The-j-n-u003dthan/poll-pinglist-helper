import type { ChatInputCommandInteraction, CacheType, InteractionResponse, BooleanCache, MessagePayload, InteractionReplyOptions, SlashCommandBuilder, MessageContextMenuCommandInteraction, ContextMenuCommandBuilder, ToAPIApplicationCommandOptions, SharedNameAndDescription, SharedSlashCommand } from "discord.js";

type AnyBuilder = SharedSlashCommand | ContextMenuCommandBuilder;
type GetInteraction<Builder extends AnyBuilder> = (Builder extends SharedSlashCommand ? ChatInputCommandInteraction<CacheType> : Builder extends ContextMenuCommandBuilder ? MessageContextMenuCommandInteraction<CacheType>: never);
type ExecuteType<Builder extends AnyBuilder> = (
    interaction: GetInteraction<Builder>,
    response: InteractionResponse<BooleanCache<CacheType>> | null
) => Promise<void>;
type CommandModule<Builder extends AnyBuilder> = { name: string, requireDevChannel?: undefined, immediateResponse?: string | MessagePayload | InteractionReplyOptions | undefined | null; data: Builder; execute: ExecuteType<Builder>; };
export type { AnyBuilder, ExecuteType, CommandModule };