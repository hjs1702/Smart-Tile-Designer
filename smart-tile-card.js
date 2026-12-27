const TYPE = 'custom:smart-tile-card';
const DEFAULTS = {type:TYPE, tile_type:'room', name:'Raumname', image:'', entity:'', show_temperature:false, navigation_path:'', radius:12, name_size:18, temperature_size:15, gradient:true, name_x:50, name_y:88, temperature_x:92, temperature_y:16, image_x:50, image_y:50, name_color:'#ffffff', temperature_color:'#ffffff', temperature_opacity:65, tile_action:'navigate', temperature_action:'more-info', show_status:true, snap_grid:0, name_weight:700, name_shadow:true, background_color:'#353535', extra_text:'', extra_entity:'', extra_x:50, extra_y:55, template_id:'', grid_options:{columns:6,rows:2}};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,Number(n)||0));
const DESIGN_KEYS=['radius','name_size','temperature_size','gradient','name_x','name_y','temperature_x','temperature_y','image_x','image_y','name_color','temperature_color','temperature_opacity','name_weight','name_shadow','background_color'];
const templateStore=()=>{try{return JSON.parse(localStorage.getItem('smart-tile-templates-v1')||'{}')||{};}catch{return {};}};
const normalize=c=>{const base={...DEFAULTS,...c};const design=base.template_id?templateStore()[base.template_id]:null;return {...base,...(design&&typeof design==='object'?design:{}),...(c?.design_overrides||{}),grid_options:{...DEFAULTS.grid_options,...(c?.grid_options||{})}};};

const css=`:host{display:block;height:100%;min-height:0}ha-card{display:block;position:relative;height:100%;min-height:110px;overflow:hidden;cursor:pointer;box-sizing:border-box;background-color:#353535}.photo{position:absolute;inset:0;background-size:cover;background-position:center}.shade{position:absolute;inset:0;pointer-events:none}.label{position:absolute;transform:translate(-50%,-50%);color:white;white-space:nowrap;line-height:1.2;text-shadow:1px 1px 4px #000;z-index:2}.name{font-weight:700;pointer-events:none}.temperature{background:rgba(0,0,0,.65);border-radius:8px;padding:4px 7px;font-weight:600;cursor:pointer;box-shadow:0 2px 5px #0003}.temperature:focus-visible,ha-card:focus-visible{outline:2px solid #4aa8ff;outline-offset:-2px}.placeholder{position:absolute;inset:0;display:grid;place-items:center;color:white;background:#536473}`;
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function runTileAction(host,c,action,entity){
 if(action==='none'||(action==='navigate'&&!c.navigation_path)||(action==='toggle'&&!entity))return;
 const tap_action=action==='navigate'?{action:'navigate',navigation_path:c.navigation_path}:{action};
 const event=new Event('hass-action',{bubbles:true,composed:true});
 event.detail={config:{entity:entity||c.entity,tap_action},action:'tap'};
 host.dispatchEvent(event);
}
function renderTile(host, config, hass, editing=false){
 const c=normalize(config);host.replaceChildren();const style=make('style');style.textContent=css;host.append(style);
 const card=make('ha-card');card.style.borderRadius=`${clamp(c.radius,0,60)}px`;card.style.backgroundColor=/^#[0-9a-fA-F]{6}$/.test(c.background_color)?c.background_color:'#353535';card.tabIndex=editing?-1:0;card.setAttribute('aria-label',c.name+' oeffnen');
 const photo=make('div','photo');photo.style.backgroundPosition=`${clamp(c.image_x,0,100)}% ${clamp(c.image_y,0,100)}%`;if(c.image)photo.style.backgroundImage=`url(${JSON.stringify(c.image)})`;else photo.append(make('div','placeholder','Kein Bild ausgewählt'));card.append(photo);
 if(c.gradient){const shade=make('div','shade');shade.style.background='linear-gradient(to bottom,rgba(0,0,0,.10),transparent 40%,rgba(0,0,0,.5))';card.append(shade);}
 const name=make('div','label name',c.name);name.style.cssText+=`left:${clamp(c.name_x,0,100)}%;top:${clamp(c.name_y,0,100)}%;font-size:${clamp(c.name_size,8,60)}px;color:${/^#[0-9a-fA-F]{6}$/.test(c.name_color)?c.name_color:"#ffffff"}`;name.style.fontWeight=String(clamp(c.name_weight,100,900));if(!c.name_shadow)name.style.textShadow='none';card.append(name);
 if(c.show_temperature&&c.tile_type==='room'){const state=hass?.states?.[c.entity];let value='–';if(state && !['unknown','unavailable',''].includes(state.state)){value=typeof hass.formatEntityState==='function'?hass.formatEntityState(state):`${state.state}${state.attributes?.unit_of_measurement?' '+state.attributes.unit_of_measurement:''}`;}
 const temp=make('div','label temperature',value);temp.style.cssText+=`left:${clamp(c.temperature_x,0,100)}%;top:${clamp(c.temperature_y,0,100)}%;font-size:${clamp(c.temperature_size,8,60)}px;color:${/^#[0-9a-fA-F]{6}$/.test(c.temperature_color)?c.temperature_color:"#ffffff"};background:rgba(0,0,0,${clamp(c.temperature_opacity,0,100)/100})`;
 if(!editing){temp.tabIndex=0;temp.setAttribute('role','button');temp.setAttribute('aria-label','Temperaturdetails');const details=e=>{e.stopPropagation();e.preventDefault();runTileAction(host,c,c.temperature_action||'more-info',c.entity);};temp.addEventListener('click',details);temp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ' )details(e);});}card.append(temp);}
 if(c.tile_type!=='room'&&c.show_status){
  const state=hass?.states?.[c.entity];const status=state?(typeof hass?.formatEntityState==='function'?hass.formatEntityState(state):state.state):'–';
  const badge=make('div','label temperature',status);badge.style.cssText+=`left:${clamp(c.temperature_x,0,100)}%;top:${clamp(c.temperature_y,0,100)}%;font-size:${clamp(c.temperature_size,8,60)}px`;
  if(!editing){badge.tabIndex=0;badge.setAttribute('role','button');badge.addEventListener('click',e=>{e.stopPropagation();runTileAction(host,c,'more-info',c.entity);});badge.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();runTileAction(host,c,'more-info',c.entity);}});}
  card.append(badge);
 }
 if(c.extra_text||c.extra_entity){const value=c.extra_entity?(hass?.states?.[c.extra_entity]?(hass?.formatEntityState?.(hass.states[c.extra_entity])||hass.states[c.extra_entity].state):'–'):c.extra_text;
  const extra=make('div','label extra',value);extra.style.cssText+=`left:${clamp(c.extra_x,0,100)}%;top:${clamp(c.extra_y,0,100)}%;font-size:13px;pointer-events:none`;card.append(extra);}
 if(!editing&&c.tile_type==='light'&&c.entity?.startsWith('light.')){
  const state=hass?.states?.[c.entity];const attrs=state?.attributes||{};
  if(attrs.brightness!==undefined){const slider=make('input','brightness');slider.type='range';slider.min='1';slider.max='100';slider.value=String(Math.round(attrs.brightness/255*100));slider.setAttribute('aria-label','Helligkeit');slider.style.cssText='position:absolute;bottom:5px;left:5%;width:90%;z-index:5';slider.addEventListener('click',e=>e.stopPropagation());slider.addEventListener('change',e=>{e.stopPropagation();hass.callService('light','turn_on',{entity_id:c.entity,brightness_pct:Number(slider.value)});});card.append(slider);}
 }
 if(!editing&&c.entity&&hass?.states?.[c.entity]&&['media','climate','cover','device','light'].includes(c.tile_type)){
  const controls=make('div','controls');controls.style.cssText='position:absolute;left:6px;right:6px;bottom:32px;z-index:6;display:flex;gap:5px;justify-content:center;align-items:center;flex-wrap:wrap';
  const add=(label,fn)=>{const b=make('button',null,label);b.type='button';b.style.cssText='border:0;border-radius:6px;padding:4px 8px;background:rgba(0,0,0,.7);color:white;cursor:pointer';b.addEventListener('click',e=>{e.stopPropagation();fn();});controls.append(b);};
  const call=(domain,service,data={})=>hass.callService(domain,service,{entity_id:c.entity,...data});
  if(c.tile_type==='media'){add('⏯',()=>call('media_player','media_play_pause'));add('−',()=>call('media_player','volume_down'));add('+',()=>call('media_player','volume_up'));}
  if(c.tile_type==='cover'){add('↑',()=>call('cover','open_cover'));add('■',()=>call('cover','stop_cover'));add('↓',()=>call('cover','close_cover'));}
  if(c.tile_type==='climate'){const t=Number(hass.states[c.entity].attributes.temperature);if(Number.isFinite(t)){add('−',()=>call('climate','set_temperature',{temperature:t-0.5}));add('+',()=>call('climate','set_temperature',{temperature:t+0.5}));}}
  if(c.tile_type==='device'&&/^(switch|input_boolean|fan)\./.test(c.entity))add('⏻',()=>runTileAction(host,c,'toggle',c.entity));
  if(c.tile_type==='light'){
   const a=hass.states[c.entity].attributes||{};
   if(a.min_color_temp_kelvin&&a.max_color_temp_kelvin){const range=make('input');range.type='range';range.min=String(a.min_color_temp_kelvin);range.max=String(a.max_color_temp_kelvin);range.value=String(a.color_temp_kelvin||a.min_color_temp_kelvin);range.setAttribute('aria-label','Farbtemperatur');range.addEventListener('click',e=>e.stopPropagation());range.addEventListener('change',e=>{e.stopPropagation();call('light','turn_on',{color_temp_kelvin:Number(range.value)});});controls.append(range);}
   if(Array.isArray(a.rgb_color)){const color=make('input');color.type='color';color.setAttribute('aria-label','Lichtfarbe');color.value='#'+a.rgb_color.map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');color.addEventListener('click',e=>e.stopPropagation());color.addEventListener('change',e=>{e.stopPropagation();const hex=color.value;call('light','turn_on',{rgb_color:[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))});});controls.append(color);}
  }
  if(controls.childNodes.length)card.append(controls);
 }
 if(!editing){const nav=()=>runTileAction(host,c,c.tile_action||'navigate',c.entity);card.addEventListener('click',nav);card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();nav();}});}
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
 constructor(){super();this.attachShadow({mode:'open'});this._config=normalize({});this._selected='name';this._undo=[];this._redo=[];}
 setConfig(c){this._config=normalize(c);if(!this.isEditingText())this.draw();}
 set hass(h){this._hass=h;if(!this.isEditingText())this.draw();}
 connectedCallback(){this.draw();}
 isEditingText(){const el=this.shadowRoot?.activeElement;return !!(el&&el.tagName==='INPUT'&&['text','search','url'].includes(el.type));}
 async selectMedia(media){
  if(!media?.media_content_id)return;
  const id=media.media_content_id;
  try{
   let image='';
   if(id.startsWith('media-source://image_upload/')){
    const imageId=id.split('/').pop();if(!/^[a-zA-Z0-9_-]+$/.test(imageId))throw Error('Ungültige Bild-ID');
    image='/api/image/serve/'+imageId+'/original';
   }else{
    const result=await this._hass.callWS({type:'media_source/resolve_media',media_content_id:id});
    image=result?.url||'';
    if(!image)throw Error('Medienquelle konnte nicht aufgelöst werden');
   }
   this.update({image, image_media_id:id});
  }catch(error){this._mediaError='Bild konnte nicht ausgewählt werden: '+error.message;this.draw();}
 }

 update(patch){this._undo.push({...this._config});if(this._undo.length>40)this._undo.shift();this._redo=[];const overrides=this._config.template_id?Object.fromEntries(Object.entries(patch).filter(([k])=>DESIGN_KEYS.includes(k))):{};this._config=normalize({...this._config,...patch,design_overrides:{...(this._config.design_overrides||{}),...overrides}});this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._config},bubbles:true,composed:true}));this.draw();}
 historyStep(which){const source=which==='undo'?this._undo:this._redo;const dest=which==='undo'?this._redo:this._undo;if(!source.length)return;dest.push({...this._config});this._config=source.pop();this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._config},bubbles:true,composed:true}));this.draw();}
 draw(){if(!this.isConnected)return;const root=this.shadowRoot;root.replaceChildren();const style=make('style');style.textContent=`:host{display:block;color:var(--primary-text-color,#eee);font-family:inherit}.panel{display:grid;gap:12px}.row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.field{display:grid;gap:4px;font-size:13px}.field input,.field select{width:100%;box-sizing:border-box;min-height:36px;border:1px solid var(--divider-color,#777);border-radius:7px;background:var(--card-background-color,#292929);color:var(--primary-text-color,#eee);padding:6px}h3{font-size:15px;margin:10px 0 0}.preview{position:relative;height:145px;border-radius:12px;overflow:hidden;border:1px solid #777;touch-action:none}.preview ha-card{min-height:145px}.preview .label{cursor:grab;pointer-events:auto}.preview .label.selected{outline:1px dashed #4db4ff;outline-offset:3px}.hint{font-size:12px;opacity:.8}.check{display:flex;gap:8px;align-items:center}button{border:1px solid var(--divider-color,#777);background:var(--card-background-color,#292929);color:inherit;border-radius:7px;padding:8px;cursor:pointer}`;root.append(style);
 const panel=make('div','panel');root.append(panel);const title=make('h3',null,'Smart Tile Designer · Kachel bearbeiten');panel.append(title);
 const preview=make('div','preview');panel.append(preview);renderTile(preview,this._config,this._hass,true);const gridSize=clamp(this._config.snap_grid,0,25);if(gridSize>0){preview.style.backgroundImage='linear-gradient(to right,#ffffff22 1px,transparent 1px),linear-gradient(to bottom,#ffffff22 1px,transparent 1px)';preview.style.backgroundSize=gridSize+'% '+gridSize+'%';}
 for(const [cls,keyx,keyy] of [['name','name_x','name_y'],['temperature','temperature_x','temperature_y']]){const el=preview.querySelector('.'+cls);if(!el)continue;el.classList.toggle('selected',this._selected===cls);el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();this._selected=cls;const rect=preview.getBoundingClientRect();const move=ev=>{let x=clamp((ev.clientX-rect.left)/rect.width*100,0,100);let y=clamp((ev.clientY-rect.top)/rect.height*100,0,100);const snap=clamp(this._config.snap_grid,0,25);if(snap){x=Math.round(x/snap)*snap;y=Math.round(y/snap)*snap;}el.style.left=x+'%';el.style.top=y+'%';this._draft={[keyx]:Math.round(x*10)/10,[keyy]:Math.round(y*10)/10};};move(e);el.setPointerCapture(e.pointerId);const up=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);this.update(this._draft||{});};el.addEventListener('pointermove',move);el.addEventListener('pointerup',up,{once:true});});}
 const field=(label,key,type='text',options)=>{const wrap=make('label','field');wrap.append(make('span',null,label));const input=make(options?'select':'input');if(options){for(const [value,text] of options){const opt=make('option',null,text);opt.value=value;input.append(opt);}}else input.type=type;input.value=this._config[key]??'';if(key==='name')input.addEventListener('input',()=>{const label=preview.querySelector('.name');if(label)label.textContent=input.value;});input.addEventListener('change',()=>this.update(key==='tile_type'?{tile_type:input.value,entity:'',tile_action:input.value==='room'?'navigate':'toggle'}:key==='image'?{image:input.value,image_media_id:''}:{[key]:type==='number'?Number(input.value):input.value}));wrap.append(input);return wrap;};
 panel.append(field('Kacheltyp (weitere folgen)','tile_type','text',[['room','Raum'],['light','Lampe'],['device','Gerät'],['media','Medien'],['climate','Klima'],['cover','Rollladen/Fenster']]));panel.append(field('Kachelname','name'));
 const mediaWrap=make('div','field');mediaWrap.append(make('span',null,'Bild aus Home Assistant auswählen oder hochladen'));
 const mediaSelector=make('ha-selector');mediaSelector.hass=this._hass;
 mediaSelector.selector={media:{accept:['image/*'],image_upload:true}};
 if(this._config.image_media_id)mediaSelector.value={media_content_id:this._config.image_media_id,media_content_type:'image/*'};
 mediaSelector.addEventListener('value-changed',e=>{e.stopPropagation();this.selectMedia(e.detail.value);});
 mediaWrap.append(mediaSelector);panel.append(mediaWrap);
 if(this._mediaError)panel.append(make('span','hint',this._mediaError));
 panel.append(field('Bild-URL (optional)','image'));
 
 const imageTools=make('div','row');
 const removeImage=make('button',null,'Bild entfernen');removeImage.type='button';removeImage.addEventListener('click',()=>this.update({image:'',image_media_id:''}));imageTools.append(removeImage);
 const imageHelp=make('span','hint','Alternativ kann weiterhin eine direkte Bild-URL verwendet werden.');panel.append(imageTools,imageHelp);
 const sensorLabel=make('label','field');sensorLabel.append(make('span',null,this._config.tile_type==='room'?'Temperatursensor auswählen':'Gerät oder Entität auswählen'));
 const sensorSelect=make('select');const empty=make('option',null,'Kein Sensor ausgewählt');empty.value='';sensorSelect.append(empty);
 const ids=Object.keys(this._hass?.states||{}).filter(id=>this._config.tile_type==='room'?id.startsWith('sensor.'):this._config.tile_type==='light'?id.startsWith('light.'):this._config.tile_type==='media'?id.startsWith('media_player.'):this._config.tile_type==='climate'?id.startsWith('climate.'):this._config.tile_type==='cover'?id.startsWith('cover.'):!id.startsWith('sensor.')).sort((a,b)=>a.localeCompare(b,'de'));
 if(this._config.entity&&!ids.includes(this._config.entity)){const missing=make('option',null,this._config.entity+' (derzeit nicht gefunden)');missing.value=this._config.entity;sensorSelect.append(missing);}
 for(const id of ids){const state=this._hass.states[id];const label=state.attributes?.friendly_name||id;const opt=make('option',null,label+' ('+id+')');opt.value=id;sensorSelect.append(opt);}
 sensorSelect.value=this._config.entity||'';sensorSelect.addEventListener('change',()=>this.update({entity:sensorSelect.value}));sensorLabel.append(sensorSelect);panel.append(sensorLabel);
 const uploadRow=make('div','field');uploadRow.append(make('span',null,'Bild vom Gerät hochladen'));
 const upload=make('input');upload.type='file';upload.accept='image/png,image/jpeg,image/webp';
 const uploadInfo=make('span','hint','Upload in Home Assistant; maximal 10 MB. Funktion benötigt Bild-Upload-Integration.');
 upload.addEventListener('change',async()=>{
  const file=upload.files?.[0];if(!file)return;
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){uploadInfo.textContent='Bitte PNG, JPEG oder WebP bis 10 MB auswählen.';return;}
  const token=this._hass?.auth?.accessToken;if(!token){uploadInfo.textContent='Keine Home-Assistant-Anmeldung für Upload verfügbar.';return;}
  upload.disabled=true;uploadInfo.textContent='Bild wird hochgeladen ...';
  try{
   const body=new FormData();body.append('file',file,file.name);
   const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),30000);let response;try{response=await fetch('/api/image/upload',{method:'POST',headers:{Authorization:'Bearer '+token},body,signal:controller.signal});}finally{clearTimeout(timeout);}
   if(!response.ok)throw Error('HTTP '+response.status);
   const result=await response.json();const id=result.id||result.image_id;
   if(!id||!/^[a-zA-Z0-9_-]+$/.test(id))throw Error('Bild-ID fehlt in Serverantwort');
   this.update({image:'/api/image/serve/'+id+'/original',image_media_id:'media-source://image_upload/'+id});
  }catch(error){upload.disabled=false;uploadInfo.textContent='Upload fehlgeschlagen: '+error.message;}
 });uploadRow.append(upload,uploadInfo);panel.append(uploadRow);
 panel.append(make('h3',null,'Bildposition'));
 const imgrow=make('div','row');imgrow.append(field('Bildausschnitt X (%)','image_x','number'),field('Bildausschnitt Y (%)','image_y','number'));panel.append(imgrow);
 const colors=make('div','row');colors.append(field('Namensfarbe','name_color','color'),field('Temperaturfarbe','temperature_color','color'));panel.append(make('h3',null,'Textfarben'),colors);
 const opacity=make('label','field');opacity.append(make('span',null,'Temperatur-Hintergrund: '+clamp(this._config.temperature_opacity,0,100)+' %'));const range=make('input');range.type='range';range.min='0';range.max='100';range.step='5';range.value=this._config.temperature_opacity;range.addEventListener('change',()=>this.update({temperature_opacity:Number(range.value)}));opacity.append(range);panel.append(opacity);
 panel.append(make('h3',null,'Tippaktionen'));
 panel.append(field('Gesamte Kachel','tile_action','text', [['navigate','Navigieren'],['more-info','Sensordetails'],['toggle','Entität schalten'],['none','Keine Aktion']]));
 panel.append(field('Temperaturanzeige','temperature_action','text', [['more-info','Sensordetails'],['navigate','Navigieren'],['none','Keine Aktion']]));
 panel.append(field('Navigationspfad','navigation_path'));
 const check=make('label','check');const cb=make('input');cb.type='checkbox';cb.checked=this._config.tile_type==='room'?!!this._config.show_temperature:!!this._config.show_status;cb.addEventListener('change',()=>this.update(this._config.tile_type==='room'?{show_temperature:cb.checked}:{show_status:cb.checked}));check.append(cb,make('span',null,this._config.tile_type==='room'?'Temperatur anzeigen':'Status anzeigen'));panel.append(check);
 const grad=make('label','check');const gc=make('input');gc.type='checkbox';gc.checked=!!this._config.gradient;gc.addEventListener('change',()=>this.update({gradient:gc.checked}));grad.append(gc,make('span',null,'Bild unten abdunkeln'));panel.append(grad);
 panel.append(make('h3',null,'Kachelname · Position und Stil'));const nrow=make('div','row');for(const [l,k] of [['X (%)','name_x'],['Y (%)','name_y'],['Schrift (px)','name_size'],['Ecken (px)','radius']])nrow.append(field(l,k,'number'));panel.append(nrow);
 panel.append(make('h3',null,'Zusätzlicher Inhalt'));
 panel.append(field('Freier Text','extra_text'));panel.append(field('Zusätzliche Sensor-ID','extra_entity'));
 const extraPos=make('div','row');extraPos.append(field('Extra X (%)','extra_x','number'),field('Extra Y (%)','extra_y','number'));panel.append(extraPos);
 panel.append(make('h3',null,'Erweiterte Gestaltung'));
 const visualRow=make('div','row');visualRow.append(field('Schriftstärke (100–900)','name_weight','number'),field('Hintergrundfarbe','background_color','color'));panel.append(visualRow);
 const shadow=make('label','check');const shadowBox=make('input');shadowBox.type='checkbox';shadowBox.checked=!!this._config.name_shadow;shadowBox.addEventListener('change',()=>this.update({name_shadow:shadowBox.checked}));shadow.append(shadowBox,make('span',null,'Textschatten'));panel.append(shadow);
 panel.append(field('Magnetraster in % (0 = aus)','snap_grid','number'));
 const historyRow=make('div','row');for(const [label,action] of [['Rückgängig','undo'],['Wiederholen','redo']]){const b=make('button',null,label);b.type='button';b.addEventListener('click',()=>this.historyStep(action));historyRow.append(b);}panel.append(historyRow);
 panel.append(make('h3',null,'Design übertragen'));
 const designRow=make('div','row');
 const keys=['radius','name_size','temperature_size','gradient','name_x','name_y','temperature_x','temperature_y','image_x','image_y','name_color','temperature_color','temperature_opacity'];
 const copy=make('button',null,'Design merken');copy.type='button';copy.addEventListener('click',()=>{try{localStorage.setItem('smart-tile-design-v1',JSON.stringify(Object.fromEntries(keys.map(k=>[k,this._config[k]]))));copy.textContent='Design gemerkt';}catch(e){copy.textContent='Speichern nicht möglich';}});
 const paste=make('button',null,'Design übernehmen');paste.type='button';paste.addEventListener('click',()=>{try{const saved=JSON.parse(localStorage.getItem('smart-tile-design-v1')||'null');if(saved&&typeof saved==='object')this.update(Object.fromEntries(keys.filter(k=>Object.hasOwn(saved,k)).map(k=>[k,saved[k]])));else paste.textContent='Kein Design gespeichert';}catch(e){paste.textContent='Design nicht lesbar';}});
 designRow.append(copy,paste);panel.append(designRow,make('span','hint','Designübertragung nur in diesem Browser. Keine zentrale, geräteübergreifende Vorlage.'));
 panel.append(make('h3',null,'Benannte Designvorlagen (dieser Browser)'));
 const templateRow=make('div','row');const templateName=make('input');templateName.placeholder='Vorlagenname';templateName.value=this._config.template_id||'';
 const saveTemplate=make('button',null,'Vorlage speichern');saveTemplate.type='button';saveTemplate.addEventListener('click',()=>{const id=templateName.value.trim();if(!id||id.length>60)return;const all=templateStore();all[id]=Object.fromEntries(DESIGN_KEYS.map(k=>[k,this._config[k]]));try{localStorage.setItem('smart-tile-templates-v1',JSON.stringify(all));this.update({template_id:id,design_overrides:{}});}catch{saveTemplate.textContent='Speichern fehlgeschlagen';}});templateRow.append(templateName,saveTemplate);panel.append(templateRow);
 const templates=make('select');templates.append(new Option('Vorlage wählen',''));for(const id of Object.keys(templateStore()).sort())templates.append(new Option(id,id));templates.value=this._config.template_id||'';templates.addEventListener('change',()=>this.update({template_id:templates.value,design_overrides:{}}));panel.append(templates,make('span','hint','Vorlagen werden im Browser gespeichert, nicht zentral auf Home Assistant.'));
 panel.append(make('h3',null,'Schnellausrichtung'));
 const align=make('div','row');
 for(const [label,x,y] of [['Name links unten',15,88],['Name mittig unten',50,88],['Temperatur rechts oben',92,16],['Temperatur links oben',15,16]]){
 const button=make('button',null,label);button.type='button';button.addEventListener('click',()=>this.update(label.startsWith('Name')?{name_x:x,name_y:y}:{temperature_x:x,temperature_y:y}));align.append(button);
 }panel.append(align);
 panel.append(make('h3',null,'Temperatur · Position und Stil'));const trow=make('div','row');for(const [l,k] of [['X (%)','temperature_x'],['Y (%)','temperature_y'],['Schrift (px)','temperature_size']])trow.append(field(l,k,'number'));panel.append(trow);
 panel.append(make('p','hint','Tipp: Namen oder Temperatur in der Vorschau ziehen. X/Y erlauben die Feineinstellung. Das Dashboard speichert die Karte automatisch.'));
 }
}
if(!customElements.get('smart-tile-card'))customElements.define('smart-tile-card',SmartTileCard);
if(!customElements.get('smart-tile-card-editor'))customElements.define('smart-tile-card-editor',SmartTileEditor);
window.customCards=window.customCards||[];if(!window.customCards.some(x=>x.type==='smart-tile-card'))window.customCards.push({type:'smart-tile-card',name:'Smart Tile Designer 0.9 (Test)',description:'Kachel mit Bild, Name und optionaler Temperatur',preview:true});
