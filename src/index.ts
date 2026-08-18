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
    // `Meow number reset!` in #meow-danger-zone
    try {
        const meow_danger_zone = client.channels.cache.get("1383688612557885501");
        if (typeof meow_danger_zone !== "undefined") {
            const assertable = meow_danger_zone.isTextBased() && !meow_danger_zone.isDMBased();
            if (!assertable) {throw Error(`
meow_danger_zone.isTextBased()===${meow_danger_zone.isTextBased()}
&& meow_danger_zone.isDMBased()===${meow_danger_zone.isDMBased()}
`.trim().replace(/\n/g,' '));}
            await meow_danger_zone.send("<@1003938403563352146> loaded :3");
            const msg = await meow_danger_zone.send("<@1457037170136191041> do you want cuddles :pleading_face:");
            await new Promise(f => setTimeout(f, 1000));
            msg.reply("Actaully no you dont get a say I'm cuddling you anyways >:3");
        }
    } catch (e) {
        console.error("meow number not reset",e)
    }
});

import { submit, allCommandsInfo, slashCommand, onRightClick } from "./registerCommands.js";

import meow from "./commands/utility/meow.js"; slashCommand(meow);
// import user from "./commands/utility/user.js"; slashCommand(user);
import fry_ from "./commands/utility/fry_.js"; slashCommand(fry_);

import rightClick from "./commands/rightClick.js"; onRightClick(rightClick);

submit();

import handleAll from "./handleAll.js";

client.on(Events.InteractionCreate, handleAll(allCommandsInfo));

client.login(SECRET_token);