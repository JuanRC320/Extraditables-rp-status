const { Client, GatewayIntentBits, ActivityType } = require("discord.js");
const Gamedig = require("gamedig");

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

const IP = "192.99.241.165"; //     ejemplo: 191.96.12.12
const PUERTO = 28058;

async function actualizarStatus() {
    try {

        const estado = await Gamedig.query({
            type: "Extraditables RP",
            host: IP,
            port: PUERTO
        });

        const jugadores = estado.players.length;
        const max = estado.maxplayers;

        client.user.setActivity(
            `${jugadores}/${max} Jugadores Ahora Mismo`,
            { type: ActivityType.Watching }
        );

    } catch (error) {

        client.user.setActivity(
            `Servidor Online 24/7`,
            { type: ActivityType.Watching }
        );

    }
}

client.once("ready", () => {

    console.log(`Bot conectado como ${client.user.tag}`);

    actualizarStatus();

    setInterval(actualizarStatus, 30000);

});

client.login(process.env.TOKEN);