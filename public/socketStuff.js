const socket = io.connect('http://localhost:9000');

const init = async()=>{
    const initData = await socket.emitWithAck('init',{
        playerName: player.name
    })

    setInterval(async()=>{
        socket.emit('tock',{
            xVector: player.xVector ? player.xVector : .1,
            yVector: player.yVector ? player.yVector : .1,
        })
    },33)

    orbs = Array.isArray(initData?.orbs) ? initData.orbs : [];
    player.indexInPlayers = initData.indexInPlayers;
    draw();
}

socket.on('tick',(playersArray)=>{
    players = playersArray;
    player.locX = players[player.indexInPlayers].playerData.locX
    player.locY = players[player.indexInPlayers].playerData.locY
})
