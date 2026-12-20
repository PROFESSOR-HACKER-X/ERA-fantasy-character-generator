const FIRST=['Kael','Lyra','Thorne','Seraphine','Dorian','Mira','Rowan','Elowen','Cassian','Isolde','Fenwick','Aurelia','Garrick','Nyx','Silas','Vesper'];
const LAST=['Stormwind','Ashfall','Nightbloom','Ironhart','Silvermere','Thornvale','Ravencrest','Emberlyn','Frostborne','Goldleaf'];
const RACES=['Human','Elf','Dwarf','Halfling','Tiefling','Dragonborn','Half-Orc','Gnome'];
const CLASSES=['Knight','Ranger','Mage','Rogue','Healer','Bard'];
const WEAPONS={Knight:['a silver longsword','a tower shield and mace','a lance of bright steel'],Ranger:['a yew longbow','twin hunting daggers','a crossbow of dark oak'],Mage:['a crystal-topped staff','a spellbook bound in silver','a wand of starwood'],Rogue:['a pair of shadow daggers','a lockpick set and short bow','a silent garrote wire'],Healer:['a staff of white ash','a satchel of glowing herbs','a chalice of dawn water'],Bard:['a silver lute','a flute carved from bone','a drum of dragon hide']};
const TRAITS=['never breaks a promise','collects maps of places that do not exist','hums before every battle','fears deep water but sails anyway','always feeds stray animals first','writes letters to a lost friend'];
const HOOKS=['must return a stolen crown before the winter feast','is hunting the beast that burned their village','carries a sealed letter that must never be opened','owes a debt to a mysterious silver dragon','searches for a sibling lost in the mirror caves','guards a key that opens any door exactly once'];
let hero=null,saved=JSON.parse(localStorage.getItem('era-heroes')||'[]');
const $=id=>document.getElementById(id),pick=a=>a[Math.floor(Math.random()*a.length)],roll=()=>3+Math.floor(Math.random()*16);
function sheetText(h){return h.name+' — '+h.race+' '+h.cls+'\nWeapon: '+h.weapon+'\nTrait: '+h.trait+'\nQuest: '+h.hook+'\nSTR '+h.stats.STR+' · DEX '+h.stats.DEX+' · INT '+h.stats.INT+' · CHA '+h.stats.CHA;}
function render(){if(!hero)return;const h=hero;
 $('sheet').innerHTML='<div class="big">'+h.name+'</div><p class="muted">'+h.race+' '+h.cls+' · wielding '+h.weapon+'</p>'
 +'<p style="margin:10px 0;line-height:1.6">Trait: '+h.trait+'.<br>Quest hook: '+h.name.split(' ')[0]+' '+h.hook+'.</p>'
 +Object.keys(h.stats).map(k=>'<div class="row" style="margin:6px 0"><span style="width:44px;font-weight:800">'+k+'</span><div class="bar" style="flex:1;margin:0"><div style="width:'+Math.round(h.stats[k]/18*100)+'%"></div></div><b>'+h.stats[k]+'</b></div>').join('');
 $('saved').innerHTML=saved.map((s,i)=>'<div class="item"><div class="grow"><b>'+s.name+'</b> <span class="muted">· '+s.race+' '+s.cls+'</span></div><button class="ghost" data-del="'+i+'">Remove</button></div>').join('')||'<p class="muted">No saved heroes yet.</p>';
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{saved.splice(+b.dataset.del,1);localStorage.setItem('era-heroes',JSON.stringify(saved));render();});}
function rollHero(){const cls=$('cls').value||pick(CLASSES);
 hero={name:pick(FIRST)+' '+pick(LAST),race:pick(RACES),cls,weapon:pick(WEAPONS[cls]),trait:pick(TRAITS),hook:pick(HOOKS),
 stats:{STR:roll(),DEX:roll(),INT:roll(),CHA:roll()}};
 const boost={Knight:'STR',Ranger:'DEX',Mage:'INT',Rogue:'DEX',Healer:'CHA',Bard:'CHA'}[cls];
 hero.stats[boost]=Math.min(18,hero.stats[boost]+3);render();$('msg').textContent='';}
$('rollBtn').onclick=rollHero;
$('copyBtn').onclick=async()=>{if(!hero)return;try{await navigator.clipboard.writeText(sheetText(hero));$('msg').textContent='✓ Character sheet copied.';}catch(e){$('msg').textContent='Copy blocked by the browser.';}};
$('saveBtn').onclick=()=>{if(!hero)return;saved.push(hero);localStorage.setItem('era-heroes',JSON.stringify(saved));render();$('msg').textContent='✓ '+hero.name+' saved to favourites.';};
rollHero();
