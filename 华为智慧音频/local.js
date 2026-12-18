for(const screen of Object.values(window.JOURNEY.screens)){
 const original=screen.variants.recorded;
 for(const mode of ['light','dark'])Object.defineProperty(screen.variants,mode,{get:()=>original});
}
