const base=(import.meta.env.BASE_URL||'/').replace(/\/$/,'');
export function assetUrl(path){
 if(!path)return undefined;
 if(/^(https?:|data:|blob:)/i.test(path))return path;
 const clean=path.startsWith('/')?path:'/'+path.replace(/^\.\//,'');
 return base&&(clean===base||clean.startsWith(base+'/'))?clean:base+clean;
}
