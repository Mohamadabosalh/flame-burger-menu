// GSAP animation settings.
function initAnimations() {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({defaults:{ease:"power3.out"}});
  tl.from(".site-header",{y:-70,opacity:0,duration:.8})
    .from(".hero .eyebrow",{y:20,opacity:0,duration:.6},"-=.3")
    .from(".hero h1 span, .hero h1 em",{y:55,opacity:0,duration:.8,stagger:.12},"-=.35")
    .from(".hero-text, .hero-cta",{y:25,opacity:0,duration:.65,stagger:.12},"-=.45")
    .from(".hero-burger",{scale:.8,opacity:0,rotation:4,duration:1.1},"-=1")
    .from(".ingredient",{scale:0,opacity:0,duration:.5,stagger:.1,ease:"back.out(1.8)"},"-=.55");
  gsap.to(".hero-burger",{y:-12,duration:2.8,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".ing-one",{y:-14,x:6,rotation:"-=8",duration:3.5,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".ing-two",{y:16,x:-5,duration:4,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to(".ing-three",{y:-12,rotation:52,duration:3,repeat:-1,yoyo:true,ease:"sine.inOut"});
  $$(".ember-field i").forEach((el,i)=>gsap.to(el,{y:-90,x:(i%2?15:-12),opacity:0,duration:2+i*.35,repeat:-1,delay:i*.3,ease:"none"}));
  if (!window.ScrollTrigger) return;
  gsap.to(".hero-visual",{yPercent:12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  $$(".reveal").forEach(el=>gsap.from(el,{y:45,opacity:0,duration:.8,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));
}

