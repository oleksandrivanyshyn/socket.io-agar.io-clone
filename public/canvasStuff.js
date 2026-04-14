
const init = () => {
    draw();
    console.log(orbs);
}
player.locX =   Math.floor(500 * Math.random() + 10);
player.locY =   Math.floor(500 * Math.random() + 10);
const draw = ()=>{
    console.log('drawing')
    context.setTransform(1,0,0,1,0,0);
    context.clearRect(0,0,canvas.width,canvas.height)
    const camX = -player.locX + canvas.width/2
    const camY = -player.locY + canvas.height/2
    context.translate(camX,camY)

    context.beginPath()
    context.fillStyle = 'rgb(255,0,0)';
    context.arc(player.locX,player.locY,10,0,Math.PI*2)
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = 'rgb(0,255,0)'
    context.stroke()
    orbs.forEach(orb=>{
        context.beginPath();
        context.fillStyle = orb.color
        context.arc(orb.locX,orb.locY,orb.radius,0,Math.PI*2);
        context.fill();
    })
    requestAnimationFrame(draw);
}
canvas.addEventListener('mousemove',(event)=>{
    const mousePosition = {
        x: event.clientX,
        y: event.clientY
    };
    const angle = Math.atan2(event.clientY - (canvas.height / 2), event.clientX - (canvas.width / 2));
    player.xVector = Math.cos(angle);
    player.yVector = Math.sin(angle);
    const speed = 10;
    const xV = player.xVector;
    const yV = player.yVector;

    if ((player.locX < 5 && xV < 0) || (player.locX > 500 && xV > 0)) {
        player.locY -= speed * yV;
    } else if ((player.locY < 5 && yV > 0) || (player.locY > 500 && yV < 0)) {
        player.locX += speed * xV;
    } else {
        player.locX += speed * xV;
        player.locY -= speed * yV;
    }
})