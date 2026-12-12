// Real BTC/USDT data from Binance for the mockups: 7-day hourly wave + live price.
(async function(){
  const HOSTS=['https://data-api.binance.vision','https://api.binance.com'];
  async function get(path){for(const h of HOSTS){try{const r=await fetch(h+path);if(r.ok)return await r.json()}catch(e){}}throw new Error('unreachable')}
  const fmt=(n)=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  try{
    const k=(await get('/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=168')).map(x=>+x[4]);
    const lo=Math.min(...k),hi=Math.max(...k),W=1000,H=300;
    const d=k.map((v,i)=>(i?'L':'M')+(i/(k.length-1)*W).toFixed(1)+' '+(H-(v-lo)/(hi-lo||1)*H*0.8-H*0.1).toFixed(1)).join(' ');
    document.querySelectorAll('[data-wave]').forEach(p=>p.setAttribute('d',d));
    const ch=((k[k.length-1]-k[0])/k[0]*100);
    document.querySelectorAll('[data-week]').forEach(e=>e.textContent=(ch>=0?'+':'')+ch.toFixed(2)+'% 7d');
  }catch(e){document.querySelectorAll('[data-wavebox]').forEach(e=>e.style.display='none')}
  async function tick(){
    try{const t=await get('/api/v3/ticker/24hr?symbol=BTCUSDT');
      document.querySelectorAll('[data-price]').forEach(e=>e.textContent=fmt(+t.lastPrice));
      document.querySelectorAll('[data-chg]').forEach(e=>{const c=+t.priceChangePercent;e.textContent=(c>=0?'+':'')+c.toFixed(2)+'% 24h'});
    }catch(e){}
  }
  tick();setInterval(tick,5000);
})();
