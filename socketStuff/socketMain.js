const io = require('../servers').io;
const app = require('../servers').app;
const Orb = require('./classes/Orb');
const PlayerData = require("./classes/PlayerData");
const PlayerConfig = require("./classes/PlayerConfig");
const Player = require("./classes/Player");
const orbs = [];
const settings = {
    defaultNumberOfOrbs: 5000,
    defaultSpeed: 6,
    defaultSize: 6,
    defaultZoom: 1.5,
    worldWidth: 500,
    worldHeight: 500,
    defaultGenericOrbSize: 5,
}
const players = [];
let tickTockInterval;
initGame();



io.on('connection',(socket)=>{
    console.log('a user connected');
    socket.on('init',(playerObj, ackCallback) =>{

        if(!players.length){
            tickTockInterval = setInterval(()=>{
                io.to('game').emit('tick',players);
            },33)
        }

        socket.join('game');
        const playerName = playerObj.playerName;
        const playerData = new PlayerData(playerName, settings);
        const playerConfig = new PlayerConfig(settings);
        const player = new Player(socket.id, playerConfig, playerData);
        players.push(player);
        ackCallback(orbs)
    });
    socket.on('disconnect',()=>{
        if(!players.length){
            clearInterval(tickTockInterval);
        }
    })
})

function initGame() {
    for(let i = 0; i < 500; i++){
        orbs.push(new Orb(settings));

    }
}
