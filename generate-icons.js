// PWAアイコン生成（依存なし・標準zlibのみ）。月ときらめきの白アイコン。
const zlib = require("zlib");
const fs = require("fs");

function crc32(buf){
  let c, crc=0xffffffff;
  for(let i=0;i<buf.length;i++){
    c = (crc ^ buf[i]) & 0xff;
    for(let k=0;k<8;k++) c = (c & 1) ? (0xedb88320 ^ (c>>>1)) : (c>>>1);
    crc = (crc>>>8) ^ c;
  }
  return (crc ^ 0xffffffff)>>>0;
}
function chunk(type, data){
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length,0);
  const t = Buffer.from(type,"ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t,data])),0);
  return Buffer.concat([len,t,data,crc]);
}
function png(size, pixels){ // pixels: Uint8Array RGBA length size*size*4
  const sig = Buffer.from([137,80,78,71,13,10,26,10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size,0); ihdr.writeUInt32BE(size,4);
  ihdr[8]=8; ihdr[9]=6; ihdr[10]=0; ihdr[11]=0; ihdr[12]=0;
  const raw = Buffer.alloc(size*(size*4+1));
  for(let y=0;y<size;y++){
    raw[y*(size*4+1)] = 0;
    pixels.copy ? pixels.copy(raw, y*(size*4+1)+1, y*size*4, y*size*4+size*4)
               : raw.set(pixels.subarray(y*size*4,y*size*4+size*4), y*(size*4+1)+1);
  }
  const idat = zlib.deflateSync(raw, {level:9});
  return Buffer.concat([sig, chunk("IHDR",ihdr), chunk("IDAT",idat), chunk("IEND",Buffer.alloc(0))]);
}

function lerp(a,b,t){return a+(b-a)*t;}
function draw(size){
  const px = Buffer.alloc(size*size*4);
  const cx = size*0.46, cy = size*0.50, R = size*0.30;     // 月の本体
  const ox = size*0.60, oy = size*0.42, OR = size*0.27;     // 切り取り円（三日月）
  // 上トップ: ゴールド  下ボトム: ラベンダー
  const c1=[244,185,66], c2=[155,140,255];
  const stars=[[0.74,0.30,size*0.045],[0.80,0.66,size*0.030],[0.30,0.74,size*0.026]];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=(y*size+x)*4;
    const t=(x+y)/(2*size);
    let r=lerp(c1[0],c2[0],t), g=lerp(c1[1],c2[1],t), b=lerp(c1[2],c2[2],t);
    // 三日月
    const dM=Math.hypot(x-cx,y-cy), dO=Math.hypot(x-ox,y-oy);
    if(dM<R && dO>OR){
      // やわらかいクリーム白
      const edge=Math.min(R-dM, dO-OR);
      const k=Math.max(0,Math.min(1,edge/(size*0.02)));
      r=lerp(r,255,k); g=lerp(g,247,k); b=lerp(b,235,k);
    }
    // きらめき（ひし形）
    for(const [sx,sy,sr] of stars){
      const px2=sx*size, py2=sy*size;
      const dd=Math.abs(x-px2)+Math.abs(y-py2);
      if(dd<sr){ const k=1-dd/sr; r=lerp(r,255,k); g=lerp(g,250,k); b=lerp(b,240,k); }
    }
    px[i]=Math.round(r); px[i+1]=Math.round(g); px[i+2]=Math.round(b); px[i+3]=255;
  }
  return px;
}
for(const s of [192,512,180]){
  fs.writeFileSync(`icon-${s}.png`, png(s, draw(s)));
  console.log(`icon-${s}.png`);
}
