import { Client, Events, IntentsBitField, ActivityType } from "discord.js";
import getEnv from "./_get_env.js";

BigInt.prototype.toJSON = function(){ return { $bigint: this.toString() }; }; declare global { interface BigInt { toJSON(): { $bigint: string; }; } }

const SECRET_token = getEnv("TOKEN");

const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent
    ]
});

client.on(Events.ClientReady, async (c) => {
    console.log(`${c.user.tag} is now online yippee`);
    c.user.setActivity({
        name: "specifically the first option of your polls",
        type: ActivityType.Watching,
    });
});

import { submit, allCommandsInfo, slashCommand, onRightClick } from "./registerCommands.js";

import meow from "./commands/utility/meow.js"; slashCommand(meow);
// import user from "./commands/utility/user.js"; slashCommand(user);

import rightClick from "./commands/rightClick.js"; onRightClick(rightClick);

submit();

import handleAll from "./handleAll.js";

client.on(Events.InteractionCreate, handleAll(allCommandsInfo));

client.login(SECRET_token);