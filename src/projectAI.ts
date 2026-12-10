import {getAI as firebaseGetAI} from 'firebase/ai';
export {getGenerativeModel,GoogleAIBackend} from 'firebase/ai';
export const projectAIEnabled=Boolean(import.meta.env.VITE_FIREBASE_API_KEY) && import.meta.env.MODE!=='netlify';
export const getAI:typeof firebaseGetAI=(...args)=>{
  if(!projectAIEnabled)throw new Error('Gemini bu yerləşdirmədə konfiqurasiya olunmayıb.');
  return firebaseGetAI(...args);
};
