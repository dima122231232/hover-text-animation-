(() => {
    const TARGET = ".text_animation";
    const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_@!#$%^&-_";
    const dur_firstText = 0.35, 
    dur_mainText = 0.35, 
    delayText = 0.2;
    
    const rand = () => CHARS[(Math.random() * CHARS.length) | 0];
    const build = (t,r,s,p) => t.split("").map((c,i)=>c===" "?"&nbsp;":i<r?`<span class="ta-r">${c}</span>`:i<s?`<span class="ta-s">${p[i]}</span>`:`<span class="ta-s">&nbsp;</span>`).join("");

    const init = () => document.querySelectorAll(TARGET).forEach(el => {
        const t = (el.dataset.lm||el.textContent).trim().toUpperCase();
        const pool = Array(t.length).fill(" ");
        let tween;

        el.innerHTML = `<span class="ta-sizer">${t}</span><span class="ta-text"></span>`;
        const text = el.querySelector(".ta-text");

        text.innerHTML = build(t, t.length, t.length, pool);

        el.onmouseenter = () => {
            tween&&tween.kill();
            pool.fill(" ");
            const o={r:0,s:0};
            tween = gsap.timeline()
                .to(o,{s:t.length,duration:dur_firstText,ease:"none",onUpdate:()=>{for(let i=0;i<t.length;i++)if(i>=o.r&&i<o.s)pool[i]=rand();text.innerHTML=build(t,o.r|0,o.s|0,pool)}})
                .to(o,{r:t.length,duration:dur_mainText,ease:"none",onUpdate:()=>{for(let i=o.r|0;i<o.s|0;i++)pool[i]=rand();text.innerHTML=build(t,o.r|0,o.s|0,pool)}},delayText);
        };

        el.onmouseleave = () => {tween&&tween.kill();text.innerHTML=build(t,t.length,t.length,pool);}
    });

    requestAnimationFrame(init);
})();
