// Draw projected cross sections along a trefoil, a wave and a twisted ring.
(() => {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin,cos,PI} = Math;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = document.querySelector('#pause');
  let phase = .3, shape = 0, running = !reduced.matches, visible = true;
  let frame, last = 0, dx = 0, dy = 0;
  function point(t) {
    const a = phase + dx, b = .3 * sin(a) + dy;
    let x,y,z;
    if (shape === 0) {
      x = 1.12*(sin(t)+2*sin(2*t));
      y = .84*(cos(t)-2*cos(2*t));
      z = -1.32*sin(3*t);
    } else {
      const r = 2.45 + .48*cos((shape+1)*t + a);
      x = 1.26*r*cos(t);
      y = .77*r*sin(t);
      z = 1.52*cos(2*t+a);
    }
    const u = x*cos(b)-z*sin(b), v = x*sin(b)+z*cos(b);
    const w = .36*sin(a+.24);
    return [u,y*cos(w)-v*sin(w),v*cos(w)+y*sin(w)];
  }
  function draw() {
    const W = canvas.width, H = canvas.height;
    if (!W || !H) return;
    ctx.clearRect(0,0,W,H);
    const rings = [];
    let left=Infinity, right=-Infinity, top=Infinity, bottom=-Infinity;
    for (let i=0; i<310; i++) {
      const t = 2*PI*i/310;
      const [x,y,z] = point(t), [u,v,w] = point(t+.001);
      const angle = Math.atan2(v-y,u-x);
      const radius = .75+.13*cos(3*t+phase*2);
      const minor = Math.max(.016,radius*Math.abs(w-z)/Math.hypot(u-x,v-y,w-z));
      const ex = Math.hypot(radius*sin(angle),minor*cos(angle));
      const ey = Math.hypot(radius*cos(angle),minor*sin(angle));
      left=Math.min(left,x-ex); right=Math.max(right,x+ex);
      top=Math.min(top,y-ey); bottom=Math.max(bottom,y+ey);
      rings.push({x,y,z,angle,radius,minor,t});
    }
    const k = Math.min(.95*W/(right-left),.86*H/(bottom-top));
    ctx.save();
    ctx.translate(W/2-k*(left+right)/2,H/2-k*(top+bottom)/2);
    ctx.scale(k,k);
    for(const {x,y,z,angle,radius,minor,t} of rings.sort((a,b)=>a.z-b.z)) {
      ctx.beginPath();
      ctx.ellipse(x,y,minor,radius,angle,0,2*PI);
      const shade = Math.round(47 + 7*z + 4*Math.sin(5*t-phase));
      ctx.fillStyle = 'hsla(12,99%,'+shade+'%,.052)';
      ctx.fill();
      ctx.lineWidth = .017;
      ctx.strokeStyle = 'hsla('+(10+3*z)+',98%,'+shade+'%,.89)';
      ctx.stroke();
    }
    ctx.restore();
  }
  function loop(now) {
    if (now-last>39) {
      phase += Math.min(now-last,80)*.00032;
      last=now;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    pause.textContent = running ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label',(running?'Pause':'Play')+' animation');
    draw();
    if (running && visible && !document.hidden) frame=requestAnimationFrame(loop);
  }
  pause.onclick = () => { running=!running; update(); };
  document.querySelector('#next').onclick = () => { shape=(shape+1)%3; draw(); };
  canvas.onpointermove = event => {
    if (!running || event.pointerType==='touch') return;
    dx=(event.offsetX/canvas.clientWidth-.5)*.8;
    dy=(event.offsetY/canvas.clientHeight-.5)*.35;
  };
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio,2);
    canvas.width=canvas.clientWidth*ratio;
    canvas.height=canvas.clientHeight*ratio;
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;update();}).observe(canvas);
  reduced.onchange = () => {running=!reduced.matches;update();};
  document.addEventListener('visibilitychange',update);
  update();
})();
