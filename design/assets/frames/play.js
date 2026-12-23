/* Plays the frames in frames.js. drawChar(ctx, name, view, move, t, x, y, height)
   view: front | left | right | back.  move: idle | walk | run | happy | pickup.  x, y = the ground under the feet.
   Happy is always from the front. Pick up is always from the side. */
{
const im={};for(const n in FRAMES)for(const k in FRAMES[n])im[n+k]=FRAMES[n][k].map(f=>{const i=new Image();i.src=f[0];return i});
/* [set, frame, seconds] */
const loop=(k,n,s)=>Array.from({length:n},(_,i)=>[k,i,s/n]),seq=(m,side,back)=>m==='walk'?side?loop('walk',8,.8):loop(back?'walkBack':'walkFront',4,.72):m==='run'?side?loop('run',8,.56):loop(back?'walkBack':'walkFront',4,.44):m==='happy'?[['happy',0,.14],['happy',1,.1],['happy',2,.24],['happy',1,.1],['happy',3,.16],['front',0,.25]]:m==='pickup'?[['side',0,.25],['pickup',0,.16],['pickup',1,.14],['pickup',2,.3],['pickup',3,.9]]:[[side?'side':back?'back':'front',0,2.6],[side?'side':back?'back':'front',back?0:1,.12],[side?'side':back?'back':'front',0,.9]];
window.drawChar=(c,name,view,move,t,x,y,h)=>{if(move==='happy')view='front';if(move==='pickup'&&view!=='right')view='left';const side=view==='left'||view==='right',q=seq(move,side,view==='back'),T=q.reduce((a,b)=>a+b[2],0);let u=(t%T+T)%T,i=0;while(i<q.length-1&&u>=q[i][2])u-=q[i++][2];const[k,f]=q[i],m=im[name+k][f],d=FRAMES[name][k][f],s=h/400;
 if(!m.complete||!m.naturalWidth)return;const air=move==='happy'&&k==='happy'&&(f===1||f===2),sy=move==='idle'?1+Math.sin(t*2)*.006:1,lift=move==='run'&&!side&&f%2?h*.03:0;
 c.save();c.translate(x,y);c.fillStyle=`rgba(42,26,18,${air?.13:.23})`;c.beginPath();c.ellipse(0,-h*.006,h*(air?.12:.16),h*.032,0,0,7);c.fill();if(view==='right')c.scale(-1,1);c.scale(s,s*sy);c.drawImage(m,-d[1],-d[2]-lift/s);c.restore()};
}
