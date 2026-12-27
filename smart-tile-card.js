const TYPE = 'custom:smart-tile-card';
const DEFAULTS = {type:TYPE, tile_type:'room', name:'Schlafzimmer', image:'', entity:'', show_temperature:true, navigation_path:'/dashboard-schlafzimmer', radius:12, name_size:18, temperature_size:15, gradient:true, name_x:50, name_y:88, temperature_x:92, temperature_y:16, grid_options:{columns:6,rows:2}};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,Number(n)||0));
const normalize=c=>({...DEFAULTS,...c,grid_options:{...DEFAULTS.grid_options,...(c.grid_options||{})}});
const css=`:host{display:block;height:100%;min-height:0}ha-card{display:block;position:relative;height:100%;min-height:110px;overflow:hidden;cursor:pointer;box-sizing:border-box;background-color:#353535}.photo{position:absolute;inset:0;background-size:cover;background-position:center}.shade{position:absolute;inset:0;pointer-events:none}.label{position:absolute;transform:translate(-50%,-50%);color:white;white-space:nowrap;line-height:1.2;text-shadow:1px 1px 4px #000;z-index:2}.name{font-weight:700;pointer-events:none}.temperature{background:rgba(0,0,0,.65);border-radius:8px;padding:4px 7px;font-weight:600;cursor:pointer;box-shadow:0 2px 5px #0003}.temperature:focus-visible,ha-card:focus-visible{outline:2px solid #4aa8ff;outline-offset:-2px}.placeholder{position:absolute;inset:0;display:grid;place-items:center;color:white;background:#536473}`;
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function renderTile(host, config, hass, editing=false){
 const c=normalize(config);host.replaceChildren();const style=make('style');style.textContent=css;host.append(style);
 const card=make('ha-card');card.style.borderRadius=`${clamp(c.radius,0,60)}px`;card.tabIndex=editing?-1:0;card.setAttribute('aria-label',c.name+' oeffnen');
 const photo=make('div','photo');if(c.image)photo.style.backgroundImage=`url(${JSON.stringify(c.image)})`;else photo.append(make('div','placeholder','Bild auswaehlen'));card.append(photo);
 if(c.gradient){const shade=make('div','shade');shade.style.background='linear-gradient(to bottom,rgba(0,0,0,.10),transparent 40%,rgba(0,0,0,.5))';card.append(shade);}
 const name=make('div','label name',c.name);name.style.cssText+=`left:${clamp(c.name_x,0,100)}%;top:${clamp(c.name_y,0,100)}%;font-size:${clamp(c.name_size,8,60)}px`;card.append(name);
 if(c.show_temperature){const state=hass?.states?.[c.entity];let value='–';if(state && !['unknown','unavailable',''].includes(state.state)){value=typeof hass.formatEntityState==='function'?hass.formatEntityState(state):`${state.state}${state.attributes?.unit_of_measurement?' '+state.attributes.unit_of_measurement:''}`;}
 const temp=make('div','label temperature',value);temp.style.cssText+=`left:${clamp(c.temperature_x,0,100)}%;top:${clamp(c.temperature_y,0,100)}%;font-size:${clamp(c.temperature_size,8,60)}px`;
 if(!editing){temp.tabIndex=0;temp.setAttribute('role','button');temp.setAttribute('aria-label','Temperaturdetails');const details=e=>{e.stopPropagation();e.preventDefault();if(c.entity)host.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:c.entity},bubbles:true,composed:true}));};temp.addEventListener('click',details);temp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ' )details(e);});}card.append(temp);}
 if(!editing){const nav=()=>{if(!c.navigation_path)return;history.pushState(null,'',c.navigation_path);window.dispatchEvent(new Event('location-changed'));};card.addEventListener('click',nav);card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();nav();}});}
 host.append(card);return card;
}
class SmartTileCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});}
 static getStubConfig(){return {...DEFAULTS};}
 static getConfigElement(){return document.createElement('smart-tile-card-editor');}
 setConfig(c){if(!c||typeof c!=='object')throw Error('Konfiguration fehlt');this._config=normalize(c);this.draw();}
 set hass(h){this._hass=h;this.draw();}
 connectedCallback(){this.draw();}
 draw(){if(this._config)renderTile(this.shadowRoot,this._config,this._hass);}
 getCardSize(){return 2;}
 getGridOptions(){return {columns:6,rows:2,min_columns:3,min_rows:1};}
}
class SmartTileEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._config=normalize({});this._selected='name';}
 setConfig(c){this._config=normalize(c);this.draw();}
 set hass(h){this._hass=h;this.draw();}
 connectedCallback(){this.draw();}
 update(patch){this._config=normalize({...this._config,...patch});this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._config},bubbles:true,composed:true}));this.draw();}
 draw(){if(!this.isConnected)return;const root=this.shadowRoot;root.replaceChildren();const style=make('style');style.textContent=`:host{display:block;color:var(--primary-text-color,#eee);font-family:inherit}.panel{display:grid;gap:12px}.row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.field{display:grid;gap:4px;font-size:13px}.field input,.field select{width:100%;box-sizing:border-box;min-height:36px;border:1px solid var(--divider-color,#777);border-radius:7px;background:var(--card-background-color,#292929);color:var(--primary-text-color,#eee);padding:6px}h3{font-size:15px;margin:10px 0 0}.preview{position:relative;height:145px;border-radius:12px;overflow:hidden;border:1px solid #777;touch-action:none}.preview ha-card{min-height:145px}.preview .label{cursor:grab;pointer-events:auto}.preview .label.selected{outline:1px dashed #4db4ff;outline-offset:3px}.hint{font-size:12px;opacity:.8}.check{display:flex;gap:8px;align-items:center}`;root.append(style);
 const panel=make('div','panel');root.append(panel);const title=make('h3',null,'Smart Tile Designer · Raumkachel');panel.append(title);
 const preview=make('div','preview');panel.append(preview);renderTile(preview,this._config,this._hass,true);
 for(const [cls,keyx,keyy] of [['name','name_x','name_y'],['temperature','temperature_x','temperature_y']]){const el=preview.querySelector('.'+cls);if(!el)continue;el.classList.toggle('selected',this._selected===cls);el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();this._selected=cls;const rect=preview.getBoundingClientRect();const move=ev=>{const x=clamp((ev.clientX-rect.left)/rect.width*100,0,100);const y=clamp((ev.clientY-rect.top)/rect.height*100,0,100);el.style.left=x+'%';el.style.top=y+'%';this._draft={[keyx]:Math.round(x*10)/10,[keyy]:Math.round(y*10)/10};};move(e);el.setPointerCapture(e.pointerId);const up=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);this.update(this._draft||{});};el.addEventListener('pointermove',move);el.addEventListener('pointerup',up,{once:true});});}
 const field=(label,key,type='text',options)=>{const wrap=make('label','field');wrap.append(make('span',null,label));const input=make(options?'select':'input');if(options){for(const [value,text] of options){const opt=make('option',null,text);opt.value=value;input.append(opt);}}else input.type=type;input.value=this._config[key]??'';input.addEventListener('change',()=>this.update({[key]:type==='number'?Number(input.value):input.value}));wrap.append(input);return wrap;};
 panel.append(field('Kacheltyp (weitere folgen)','tile_type','text',[['room','Raum']]));panel.append(field('Raumname','name'));panel.append(field('Bild-URL (Home Assistant Medien)','image'));panel.append(field('Temperatursensor (Entity-ID)','entity'));panel.append(field('Navigationspfad','navigation_path'));
 const check=make('label','check');const cb=make('input');cb.type='checkbox';cb.checked=!!this._config.show_temperature;cb.addEventListener('change',()=>this.update({show_temperature:cb.checked}));check.append(cb,make('span',null,'Temperatur anzeigen'));panel.append(check);
 const grad=make('label','check');const gc=make('input');gc.type='checkbox';gc.checked=!!this._config.gradient;gc.addEventListener('change',()=>this.update({gradient:gc.checked}));grad.append(gc,make('span',null,'Bild unten abdunkeln'));panel.append(grad);
 panel.append(make('h3',null,'Raumname · Position und Stil'));const nrow=make('div','row');for(const [l,k] of [['X (%)','name_x'],['Y (%)','name_y'],['Schrift (px)','name_size'],['Ecken (px)','radius']])nrow.append(field(l,k,'number'));panel.append(nrow);
 panel.append(make('h3',null,'Temperatur · Position und Stil'));const trow=make('div','row');for(const [l,k] of [['X (%)','temperature_x'],['Y (%)','temperature_y'],['Schrift (px)','temperature_size']])trow.append(field(l,k,'number'));panel.append(trow);
 panel.append(make('p','hint','Tipp: Namen oder Temperatur in der Vorschau ziehen. X/Y erlauben die Feineinstellung. Das Dashboard speichert die Karte automatisch.'));
 }
}
if(!customElements.get('smart-tile-card'))customElements.define('smart-tile-card',SmartTileCard);
if(!customElements.get('smart-tile-card-editor'))customElements.define('smart-tile-card-editor',SmartTileEditor);
window.customCards=window.customCards||[];if(!window.customCards.some(x=>x.type==='smart-tile-card'))window.customCards.push({type:'smart-tile-card',name:'Smart Tile Card (Test)',description:'Raumfoto mit Name, Temperatur und visueller Positionierung',preview:true});
