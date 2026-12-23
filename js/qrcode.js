/* ISO/IEC 18004 QR encoder: UTF-8 byte mode, versions 1-10, error correction M. */
(function (global) {
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  let value = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = value; LOG[value] = i; value <<= 1; if (value & 0x100) value ^= 0x11d; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const SPECS = {
    1:[10,1,16,0,0,[ ]], 2:[16,1,28,0,0,[6,18]], 3:[26,1,44,0,0,[6,22]],
    4:[18,2,32,0,0,[6,26]], 5:[24,2,43,0,0,[6,30]], 6:[16,4,27,0,0,[6,34]],
    7:[18,4,31,0,0,[6,22,38]], 8:[22,2,38,2,39,[6,24,42]],
    9:[22,3,36,2,37,[6,26,46]], 10:[26,4,43,1,44,[6,28,50]]
  };
  function mul(a,b) { return !a || !b ? 0 : EXP[LOG[a] + LOG[b]]; }
  function generatorPoly(degree) {
    let p=[1];
    for(let i=0;i<degree;i++){const next=Array(p.length+1).fill(0),root=EXP[i];for(let j=0;j<p.length;j++){next[j]^=p[j];next[j+1]^=mul(p[j],root)}p=next}
    return p;
  }
  function remainder(data,degree) {
    const gen=generatorPoly(degree),res=Array(degree).fill(0);
    for(const byte of data){const factor=byte^res.shift();res.push(0);for(let i=0;i<degree;i++)res[i]^=mul(gen[i+1],factor)}
    return res;
  }
  function makeCodewords(bytes,version) {
    const [ecPerBlock,g1Count,g1Data,g2Count,g2Data]=SPECS[version];
    const dataCapacity=(g1Count*g1Data)+(g2Count*g2Data),countBits=version<10?8:16;
    if(bytes.length >= 2**countBits || 4+countBits+bytes.length*8>dataCapacity*8)throw Error('Text is too long for QR version '+version);
    const bits=[];const put=(n,width)=>{for(let i=width-1;i>=0;i--)bits.push((n>>>i)&1)};
    put(4,4);put(bytes.length,countBits);bytes.forEach(b=>put(b,8));
    for(let i=0;i<Math.min(4,dataCapacity*8-bits.length);i++)bits.push(0);
    while(bits.length%8)bits.push(0);
    const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|(bits[i+j]||0);data.push(b)}
    for(let pad=0;data.length<dataCapacity;pad++)data.push(pad%2?0x11:0xec);
    const blocks=[];let offset=0;
    for(let i=0;i<g1Count;i++){const part=data.slice(offset,offset+g1Data);offset+=g1Data;blocks.push({data:part,ec:remainder(part,ecPerBlock)})}
    for(let i=0;i<g2Count;i++){const part=data.slice(offset,offset+g2Data);offset+=g2Data;blocks.push({data:part,ec:remainder(part,ecPerBlock)})}
    const out=[],maxData=Math.max(...blocks.map(b=>b.data.length));
    for(let i=0;i<maxData;i++)for(const b of blocks)if(i<b.data.length)out.push(b.data[i]);
    for(let i=0;i<ecPerBlock;i++)for(const b of blocks)out.push(b.ec[i]);
    return out;
  }
  function bch(value,polynomial) { let v=value;while((v.toString(2).length-1)>=(polynomial.toString(2).length-1))v^=polynomial<<((v.toString(2).length-1)-(polynomial.toString(2).length-1));return v; }
  function makeMatrix(version,codewords) {
    const size=17+4*version,modules=Array.from({length:size},()=>Array(size).fill(false)),reserved=Array.from({length:size},()=>Array(size).fill(false));
    function set(r,c,dark,lock=true){if(r<0||c<0||r>=size||c>=size)return;modules[r][c]=!!dark;if(lock)reserved[r][c]=true}
    function finder(r0,c0){for(let dr=-1;dr<=7;dr++)for(let dc=-1;dc<=7;dc++){const r=r0+dr,c=c0+dc;if(r<0||c<0||r>=size||c>=size)continue;const inside=dr>=0&&dr<=6&&dc>=0&&dc<=6;set(r,c,inside&&(dr===0||dr===6||dc===0||dc===6||(dr>=2&&dr<=4&&dc>=2&&dc<=4)))}}
    finder(0,0);finder(0,size-7);finder(size-7,0);
    for(let i=8;i<size-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
    const centers=SPECS[version][5];
    for(const r0 of centers)for(const c0 of centers){if((r0===6&&c0===6)||(r0===6&&c0===size-7)||(r0===size-7&&c0===6))continue;for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++){const d=Math.max(Math.abs(dr),Math.abs(dc));set(r0+dr,c0+dc,d!==1)}}
    if(version>=7){const vBits=(version<<12)|bch(version<<12,0x1f25);for(let i=0;i<18;i++){const bit=((vBits>>>i)&1)!==0;const r=Math.floor(i/3),c=i%3+size-11;set(r,c,bit);set(c,r,bit)}}
    const formatData=0,format=(formatData<<10)|bch(formatData<<10,0x537),formatBits=format^0x5412;
    for(let i=0;i<15;i++){const bit=((formatBits>>>i)&1)!==0;if(i<6)set(i,8,bit);else if(i<8)set(i+1,8,bit);else set(size-15+i,8,bit);if(i<8)set(8,size-1-i,bit);else set(8, i===8?7:14-i, bit)}
    set(size-8,8,true);
    const bits=[];for(const byte of codewords)for(let i=7;i>=0;i--)bits.push((byte>>>i)&1);
    let index=0,up=true;
    for(let right=size-1;right>=1;right-=2){if(right===6)right--;for(let k=0;k<size;k++){const r=up?size-1-k:k;for(let j=0;j<2;j++){const c=right-j;if(!reserved[r][c]){const raw=bits[index++]||0;modules[r][c]=Boolean(raw^((r+c)%2===0?1:0))}}}up=!up}
    return modules;
  }
  function generateMatrix(text) {
    const bytes=Array.from(new TextEncoder().encode(String(text)));
    for(let version=1;version<=10;version++){const [ec,n1,d1,n2,d2]=SPECS[version],capacity=n1*d1+n2*d2;if(4+(version<10?8:16)+bytes.length*8<=capacity*8)return makeMatrix(version,makeCodewords(bytes,version))}
    throw Error('Text exceeds QR version 10 capacity');
  }
  function renderToCanvas(canvas,text,opts={}) {
    const matrix=generateMatrix(text),ctx=canvas.getContext('2d'),n=matrix.length,margin=opts.margin??4,extent=n+margin*2,scale=Math.floor(Math.min(canvas.width,canvas.height)/extent),offsetX=Math.floor((canvas.width-scale*extent)/2),offsetY=Math.floor((canvas.height-scale*extent)/2);
    ctx.fillStyle=opts.background||'#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle=opts.foreground||'#162c29';
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(matrix[r][c])ctx.fillRect(offsetX+(c+margin)*scale,offsetY+(r+margin)*scale,scale,scale);
    return matrix;
  }
  function downloadQrCard(text,opts={}) {
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),w=720,h=860;canvas.width=w;canvas.height=h;ctx.fillStyle=opts.cardColor||'#f8f6f1';ctx.fillRect(0,0,w,h);ctx.fillStyle='#1c2321';ctx.textAlign='center';ctx.font='700 36px system-ui,sans-serif';ctx.fillText(opts.title||'My personal space',w/2,80);
    const qr=document.createElement('canvas');qr.width=420;qr.height=420;renderToCanvas(qr,text,{margin:4});ctx.drawImage(qr,150,130);ctx.fillStyle='#515b57';ctx.font='16px system-ui,monospace';const label=String(text);ctx.fillText(label.length>64?label.slice(0,61)+'...':label,w/2,600);ctx.font='18px system-ui,sans-serif';ctx.fillText(opts.caption||'Scan to visit',w/2,660);const a=document.createElement('a');a.download=opts.filename||'qr-card.png';a.href=canvas.toDataURL('image/png');a.click();
  }
  global.HubQR={generateMatrix,renderToCanvas,downloadQrCard};
  global.MasahatiQR={draw:renderToCanvas};
})(window);
