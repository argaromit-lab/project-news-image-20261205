import {spawnSync} from 'node:child_process';
for(const args of [
  ['G:/bounties/fast-render.mjs','index.html','entry.png','infographic'],
  ['sixband/export.mjs','entry.png','entry.png'],
]){
  const result=spawnSync(process.execPath,args,{stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
