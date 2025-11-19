/*
Production-ready example server for Spin-to-Win (Node 18+).
- Verifies a simple API key header (set SPIN_API_KEY) for basic protection.
- Uses Supabase service role to safely update DB and enforce daily limits.
- Deploy to Vercel, Render, or any Node host.
*/
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;
const SPIN_API_KEY = process.env.SPIN_API_KEY || ''; // simple server auth header

if(!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing Supabase env vars');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
const MAX_SPINS_PER_DAY = Number(process.env.MAX_SPINS_PER_DAY || 5);

function requireApiKey(req, res, next){
  const key = req.headers['x-api-key'] || req.query.api_key;
  if(!SPIN_API_KEY) return res.status(500).json({error:'server not configured with SPIN_API_KEY'});
  if(key !== SPIN_API_KEY) return res.status(401).json({error:'invalid api key'});
  next();
}

app.post('/spin', requireApiKey, async (req, res) => {
  try{
    const { fid, points, segment } = req.body;
    if(!fid || typeof points !== 'number') return res.status(400).json({error:'missing fields'});
    const today = new Date().toISOString().slice(0,10);
    // check daily limits
    const { data: dlrows, error: dlerr } = await supabase.from('daily_limits').select('spins').eq('fid', fid).eq('spin_date', today).limit(1);
    if(dlerr) throw dlerr;
    let spins = 0;
    if(dlrows && dlrows.length) spins = dlrows[0].spins;
    if(spins >= MAX_SPINS_PER_DAY) return res.status(403).json({error:'daily limit reached'});
    // upsert daily_limits
    const up = await supabase.from('daily_limits').upsert({fid: fid, spin_date: today, spins: spins + 1}, {onConflict: ['fid','spin_date']});
    if(up.error) throw up.error;
    // call rpc to update totals + insert spin
    const rpc = await supabase.rpc('update_user_points', {p_fid: fid, p_points: points});
    if(rpc.error) throw rpc.error;
    return res.json({ok:true, awarded: points});
  }catch(e){ console.error(e); return res.status(500).json({error: String(e)}) }
});

app.post('/redeem', requireApiKey, async (req,res)=>{
  try{
    const { fid, points } = req.body;
    if(!fid || !points) return res.status(400).json({error:'missing'});
    // TODO: check balance and create redemption record
    // This demo simply returns ok
    return res.json({ok:true, message:'redeem queued (demo)'});
  }catch(e){ res.status(500).json({error:String(e)}) }
});

app.post('/ensure-user', requireApiKey, async (req,res)=>{
  try{
    const { fid, username } = req.body;
    if(!fid) return res.status(400).json({error:'missing fid'});
    const up = await supabase.from('users').upsert({fid: fid, username: username});
    if(up.error) throw up.error;
    return res.json({ok:true});
  }catch(e){ res.status(500).json({error:String(e)}) }
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
