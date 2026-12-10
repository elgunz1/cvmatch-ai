import {getUser,handleAuthCallback,type User} from '@netlify/identity';

export const netlifyAccounts=import.meta.env.MODE==='netlify';
export const netlifyLoginUrl='https://shimmering-puffpuff-f1e6df.netlify.app/';
let initial:ReturnType<typeof start>|undefined;
async function start(){
  const callback=await handleAuthCallback();
  return {callback,user:callback?.user??await getUser()};
}
export function loadHostedIdentity(){return initial??=start();}
export function hostedProfile(user:User){
  if (!user.confirmedAt) return null;
  const meta=user.userMetadata??{};
  return {
    id:user.id,
    name:user.name||user.email?.split('@')[0]||'İstifadəçi',
    email:user.email||'',
    title:typeof meta.title==='string'?meta.title:'',
    bio:typeof meta.bio==='string'?meta.bio:'',
    createdAt:user.createdAt||''
  };
}
