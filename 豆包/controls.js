(()=>{
 const d=window.JOURNEY,v=window.__UJR_VIEWER__, header=document.querySelector('.header-actions');
 const left=header.previousElementSibling, bar=header.parentElement;
 bar.classList.add('review-bar');
 const el=(tag,cls,text='')=>{const item=document.createElement(tag);item.className=cls;item.textContent=text;return item};
 const glyph=(path,size=16)=>{
   const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
   icon.setAttribute('width',size);icon.setAttribute('height',size);icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
   icon.innerHTML='<path stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" d="'+path+'"/>';return icon
 };
 const logo=name=>{const img=el('img','brand');img.src='../'+name+'/icon.svg';img.alt='';return img};
 const label=el('div','product-label');
 label.append(...left.children);left.append(logo(d.title),label);
 const products=el('nav','products');products.setAttribute('aria-label','切换产品');
 for(const name of d.products)if(name!==d.title){
   const a=el('a','product');a.href='../'+name+'/index.html';a.title=name;a.setAttribute('aria-label',name);a.append(logo(name),el('span','',name));products.append(a)
 }
 const wrap=el('div','directory'),btn=el('button','directory-button'),panel=el('div','route-list');
 panel.id='routes';panel.hidden=true;panel.setAttribute('role','menu');panel.setAttribute('aria-label','流程目录');
 btn.append(glyph('M4 5h4v4H4zM4 15h4v4H4zM12 7h9M12 17h9'), '流程目录',glyph('M6 9l6 6 6-6',14));
 btn.setAttribute('aria-haspopup','menu');btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');
 wrap.append(btn,panel);header.prepend(products,wrap);
 const branches=new Set(d.branches.map(b=>b.nodes[0].id)),items=[];
 let lastGroup='',current;
 const toggle=(show,restore=false)=>{
   panel.hidden=!show;btn.setAttribute('aria-expanded',show);
   if(show){panel.style.maxHeight=Math.max(96,innerHeight-btn.getBoundingClientRect().bottom-24)+'px';(current||items[0]).focus({preventScroll:true});(current||items[0]).scrollIntoView({block:'nearest'})}
   else if(restore)btn.focus({preventScroll:true})
 };
 for(const [title,id] of [[d.first||'首次进入','s01'],...d.routes]){
   const group=branches.has(id)?'子流程':'主流程';
   if(lastGroup!==group){panel.append(el('div','route-label',group));lastGroup=group}
   const item=el('button','route-item');item.setAttribute('role','menuitem');item.tabIndex=-1;item.dataset.target=id;
   item.append(el('span','route-no',String(items.length+1).padStart(2,'0')),title,glyph('M5 12h14m-6-6 6 6-6 6',14));
   item.onclick=()=>{current?.removeAttribute('aria-current');current=item;item.setAttribute('aria-current','true');toggle(false,true);v.focusNode(id,{animate:true})};
   panel.append(item);items.push(item)
 }
 btn.onclick=()=>toggle(panel.hidden);
 wrap.addEventListener('keydown',e=>{
   const key=e.key;
   if(key==='Tab'){toggle(false);return}
   if(!['ArrowDown','ArrowUp','Home','End','Escape','Enter',' '].includes(key))return;
   e.stopPropagation();if(key==='Enter'||key===' ')return;
   e.preventDefault();if(key==='Escape'){toggle(false,true);return}
   const i=items.indexOf(document.activeElement);
   if(panel.hidden)toggle(true);
   items[key==='Home'?0:key==='End'?items.length-1:(i+(key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
 });
 document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))toggle(false)},true);
 document.addEventListener('focusin',e=>{if(!wrap.contains(e.target))toggle(false)});
 const zh={'Zoom':'缩放','Prev':'上一张','Next':'下一张','Fit to screen':'适应屏幕','Zoom in':'放大','Zoom out':'缩小','Light':'浅色画布','Dark':'深色画布','Theme':'画布背景','Reset zoom to 100%':'还原至 100%','Screen':'页面','Step':'步骤','Decision':'判断','Show minimap':'显示缩略图','Hide minimap':'隐藏缩略图','Switch to Dark mode':'切换深色画布','Switch to Light mode':'切换浅色画布','No matching nodes or actions':'无匹配项','Screens':'页面目录','Loading journey...':'正在加载…','Jump to screen, branch, or action…':'搜索页面或操作…'};
 function enhance(){
  for(const el of document.querySelectorAll('.zoom-label,.detail-step span,.palette-item span,.palette-empty,.loader-label'))if(zh[el.textContent])el.textContent=zh[el.textContent];
  for(const el of document.querySelectorAll('[title],[aria-label],[placeholder]'))for(const k of ['title','aria-label','placeholder']){
    const value=el.getAttribute(k);if(!value)continue;
    const str=zh[value]||value.replace(/^Enlarge: /,'放大查看 · ').replace(/^Collapse /,'收起 · ');
    if(str!==value)el.setAttribute(k,str)
  }
 }
 enhance();new MutationObserver(changes=>{if(changes.some(c=>[...c.addedNodes].some(n=>n.nodeType===1)))enhance()}).observe(document.body,{childList:true,subtree:true});
})()
