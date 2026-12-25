/* تخزين المنيو — نسخة تجريبية على API عام
   المنيو الكامل في data.js، والتعديلات بتتحفظ كـ«فرق» صغير في الأوبجكت ده،
   فاللينك ثابت والـQR صغير، وأي جهاز بيشوف نفس التعديلات. */
(function(){
  var API = 'https://api.restful-api.dev/objects/ff808181a2289a8e01a2ab2f56946271';

  function clone(o){ return JSON.parse(JSON.stringify(o)); }

  function applyPatch(base, patch){
    var d = clone(base);
    if(!patch) return d;
    if(patch.s && d.shop){
      for(var k in patch.s){ if(Object.prototype.hasOwnProperty.call(patch.s,k)) d.shop[k] = patch.s[k]; }
    }
    if(patch.up){
      var byId = {};
      d.items.forEach(function(i){ byId[i.id] = i; });
      for(var id in patch.up){
        if(!byId[id]) continue;
        var ch = patch.up[id];
        for(var f in ch){ if(Object.prototype.hasOwnProperty.call(ch,f)) byId[id][f] = ch[f]; }
      }
    }
    if(patch.del && patch.del.length){
      d.items = d.items.filter(function(i){ return patch.del.indexOf(i.id) < 0; });
    }
    if(patch.add && patch.add.length){
      d.items = d.items.concat(patch.add);
    }
    return d;
  }

  function diffPatch(base, data){
    var p = {};
    var s = {}, sk = false;
    for(var k in data.shop){
      if(JSON.stringify(data.shop[k]) !== JSON.stringify(base.shop[k])){ s[k] = data.shop[k]; sk = true; }
    }
    if(sk) p.s = s;

    var byId = {};
    base.items.forEach(function(i){ byId[i.id] = i; });
    var up = {}, add = [], del = [], ucount = 0;
    var FIELDS = ['ar','en','desc','price','img','cat','sold'];
    data.items.forEach(function(i){
      var b = byId[i.id];
      if(!b){ add.push(i); return; }
      var ch = {}, n = 0;
      FIELDS.forEach(function(f){
        if(JSON.stringify(i[f]) !== JSON.stringify(b[f])){ ch[f] = i[f]; n++; }
      });
      if(n){ up[i.id] = ch; ucount++; }
    });
    base.items.forEach(function(b){
      var still = data.items.some(function(i){ return i.id === b.id; });
      if(!still) del.push(b.id);
    });
    if(ucount) p.up = up;
    if(add.length) p.add = add;
    if(del.length) p.del = del;
    return p;
  }

  async function getPatch(){
    var c = new AbortController();
    var t = setTimeout(function(){ c.abort(); }, 7000);
    try{
      var r = await fetch(API + '?t=' + Date.now(), {cache:'no-store', signal:c.signal});
      clearTimeout(t);
      if(!r.ok) return null;
      var j = await r.json();
      return (j && j.data) ? j.data : null;
    }catch(e){ clearTimeout(t); return null; }
  }

  async function putPatch(patch){
    var r = await fetch(API, {
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ name:'slapbun-menu', data: patch })
    });
    if(!r.ok) throw new Error('http ' + r.status);
    return true;
  }

  async function loadMenu(){
    var patch = await getPatch();
    return applyPatch(window.MENU_DEFAULT, patch);
  }

  window.MenuStore = { API:API, applyPatch:applyPatch, diffPatch:diffPatch, getPatch:getPatch, putPatch:putPatch, loadMenu:loadMenu, clone:clone };
})();
