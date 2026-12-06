import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(path.join(process.env.APPDATA,'npm/node_modules/sixband-export.cjs'));
const sharp=require('sharp');
const [input='entry.png',output='entry.png']=process.argv.slice(2);
const raw=fs.readFileSync(input);
let image=await sharp(raw).removeAlpha().toColourspace('srgb').withIccProfile('srgb').png({palette:false,compressionLevel:9,effort:10}).toBuffer();
if(image.length>=350000){
  const quantized=await sharp(raw).removeAlpha().png({palette:true,colours:192,dither:0,compressionLevel:9,effort:10}).toBuffer();
  image=await sharp(quantized).removeAlpha().toColourspace('srgb').withIccProfile('srgb').png({palette:false,compressionLevel:9,effort:10}).toBuffer();
}
if(image.length>=350000)throw Error(`PNG is still too large: ${image.length}`);
fs.writeFileSync(output,image);
fs.mkdirSync('artifacts/sixband',{recursive:true});
for(const width of [512,400,300])await sharp(image).resize(width,width,{kernel:'lanczos3'}).png({compressionLevel:9}).toFile(`artifacts/sixband/preview-${width}.png`);
console.log(JSON.stringify({output,bytes:image.length,sha256:crypto.createHash('sha256').update(image).digest('hex')}));
