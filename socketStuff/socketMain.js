const io = require('../servers').io;
const app = require('../servers').app;
const Orb = require('./classes/Orb');
const orbs = [];

initGame();
io.on('connection',(socket)=>{
    console.log('a user connected');
    socket.emit('init',{
        orbs
    });
})

function initGame() {
    for(let i = 0; i < 500; i++){
        orbs.push(new Orb());

    }
}
