// The page is a Git graph. Its commits follow section positions as content changes.
(() => {
  const svg = document.getElementById("commit-map");
  const main = document.getElementById("main");
  const ids = ["home","about","skills","projects","education","achievements","contact"];
  const labels = ["main","profile.md","stack.json","projects/","education.md","milestones.log","merge"];
  const coral = "#ff705c", mint = "#78dbbc", gray = "#878e99";
  let pending = false, previous = "";
  function render() {
    pending = false;
    const sections = ids.map(id => document.getElementById(id));
    if (sections.some(el => !el)) return;
    const w = document.documentElement.clientWidth, h = main.offsetHeight;
    const mobile = w < 810, edge = mobile ? 9 : Math.max(26,(w-1190)/2);
    const right = w-edge;
    const top = el => Math.round(el.getBoundingClientRect().top + scrollY);
    const ys = sections.map((el,i)=> i ? top(el.querySelector("h2") || el)+18 : top(el)+65);
    const cards = [...document.querySelectorAll("#projects .editable-project")];
    const key = [w,h,...ys,...cards.map(top)].join("/");
    if (key===previous) return;
    previous=key;
    svg.setAttribute("width",w);
    svg.setAttribute("height",h);
    let art = '<defs><pattern id="dot-matrix" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".85" fill="#949caa" opacity=".16"/></pattern></defs><rect width="100%" height="100%" fill="url(#dot-matrix)"/>';
    art+='<path class="progress" pathLength="1" d="M'+edge+' '+ys[0]+' V'+(ys[6]+60)+'" stroke="'+coral+'" stroke-width="2" fill="none"/>';
    function path(d,color,opacity=.48,move=false) {
      art += '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-opacity="'+opacity+'" stroke-width="1.35"/>';
      if(move) art+='<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" class="packet"/>';
    }
    function node(x,y,color,r=4) {
      art+='<circle cx="'+x+'" cy="'+y+'" r="'+(r+4)+'" fill="'+color+'" opacity=".09"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#101113" stroke="'+color+'" stroke-width="1.6"/>';
    }
    function text(x,y,value,color=gray,anchor="start",size=12) {
      art+='<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+anchor+'">'+value+'</text>';
    }
    function branch(x,to,start,end,color) {
      const a=Math.min(54,(end-start)/5);
      path('M'+x+' '+start+' C'+x+' '+(start+a)+' '+to+' '+(start+a)+' '+to+' '+(start+2*a)+' V'+(end-2*a)+' C'+to+' '+(end-a)+' '+x+' '+(end-a)+' '+x+' '+end,color,.45,true);
    }
    const [home,about,skills,projects,edu,awards,contact]=ys;
    const finish = Math.min(h-38,contact+110);
    path('M'+edge+' '+home+' V'+finish,coral,.36,true);
    path('M'+right+' '+home+' V'+finish,mint,.26,true);
    if(!mobile) {
      branch(edge,edge+27,home+52,about-50,coral);
      branch(right,right-27,home+132,about-94,mint);
      branch(edge,edge+15,skills-52,projects-42,mint);
      branch(right,right-14,edu-25,awards-30,coral);
      // A small code sample and its corresponding branch history frame the portrait.
      if(w>=1080){
        const bx=edge+46, by=home+103;
        const profile = window.portfolio;
        const stack = Object.values(profile.stack).flat();
        const lines=["const developer = {","  name: "+JSON.stringify(profile.name.split(" ")[0])+",","  stack: ["];
        let row="    ";
        for(const skill of stack){
          const token=JSON.stringify(skill)+",";
          if(row.length>4 && (row+token).length>26){lines.push(row.trimEnd());row="    ";}
          row+=token+" ";
        }
        if(row.trim()) lines.push(row.trimEnd());
        lines.push("  ],","  status: "+JSON.stringify(profile.status),"};");
        const size=Math.min(12,(w/2-edge-340)/16);
        lines.forEach((line,i)=>{
          text(bx,by+i*21,String(i+1).padStart(2,"0"),"#717682","end",11);
          const escaped=line.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
          text(bx+13+(line.length-line.trimStart().length)*size*.6,by+i*21,escaped.trimStart(),i===0?coral:line.startsWith("    ")?mint:"#c5cbd4","start",Math.max(10,size));
        });
        const x=right-190, y=home+190;
        path('M'+x+' '+y+' v168',gray);
        branch(x,x+22,y+24,y+144,mint);
        const branches = profile.projects.slice(0, 4).map(item =>
          "feat/" + (item.branch || item.title).toLowerCase().replace(/[^a-z0-9-]/g,"-").slice(0,16));
        ["main",...branches,"merge"].forEach((s,i)=>{
          const end=i===0||i===branches.length+1;
          const px=x+(end?0:22), rowY=y+i*168/(branches.length+1);
          node(px,rowY,end?coral:mint,3.5);
          text(px+15,rowY+4,s,"#b8bfc6");
        });
        node(edge+27,by+48,coral);node(right-27,y+56,mint);
      }
    }
    // Split the history at Projects and merge the two paths just above Contact.
    const split=projects+40;
    const merge=contact-53;
    const center=w/2;
    for (const [x,color] of [[edge,coral],[right,mint]]) {
      const sign=x< center?1:-1;
      path('M'+center+' '+split+' H'+(x+sign*22)+' Q'+x+' '+split+' '+x+' '+(split+22),color,.35,true);
      path('M'+x+' '+(merge-22)+' Q'+x+' '+merge+' '+(x+sign*22)+' '+merge+' H'+center,color,.35,true);
    }
    node(center,split,coral);node(center,merge,mint);
    cards.forEach((card,i)=>node(i%2?right:edge,top(card)+65,i%2?mint:coral));
    ys.forEach((y,i)=>{
      node(edge,y,coral,mobile?3:5);
      node(right,y,mint,mobile?3:4);
      if(mobile){
        if(i===2||i===6) text(w/2,y-36,"[ "+labels[i]+" ]",gray,"middle",10);
      } else {
        text(edge+14,y+4,labels[i],i===0?coral:gray);
        text(right-14,y+4,"0"+(i+1)+" / 07",gray,"end",11);
      }
    });
    svg.innerHTML=art;
  }
  function schedule(){
    if(!pending){pending=true;requestAnimationFrame(render)}
  }
  const observer=new ResizeObserver(schedule);
  observer.observe(main);
  ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});
  addEventListener("load",schedule);
  addEventListener("resize",schedule);
  document.fonts.ready.then(schedule);
  render();
})();