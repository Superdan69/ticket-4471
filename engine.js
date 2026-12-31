// The offline model: download once, load, then two small jobs: sort a message and write a reply.
import { Wllama } from './engine/wllama.js';
const FILE = 'qwen3-0.6b.gguf', here = p => new URL(p, import.meta.url).href;
let llm = null, loading = null, info = null, base = null;

export const getInfo = async () => info ??= await fetch(here('model/info.json')).then(r => r.ok ? r.json() : null).catch(() => null);
const dir = () => navigator.storage.getDirectory();
const saved = async () => { try { return (await (await (await dir()).getFileHandle(FILE)).getFile()).size } catch { return 0 } };

// 'none' = this copy of the app has no model, 'get' = needs downloading, 'ready' = on the phone
export async function status() {
  const i = await getInfo();
  if (!i || !navigator.storage?.getDirectory) return { state: 'none' };
  const have = await saved();
  return { state: have === i.size ? 'ready' : 'get', have, size: i.size };
}

export async function download(onProgress) {
  const i = await getInfo(); navigator.storage.persist?.();
  const h = await (await dir()).getFileHandle(FILE, { create: true });
  let have = await saved(), at = 0;
  if (have > i.size) have = 0;
  for (const [name, size] of i.parts) {
    if (have >= at + size) { at += size; onProgress(at, i.size); continue }   // already saved, so a dropped download carries on
    const r = await fetch(here('model/' + name)); if (!r.ok) throw Error('Download failed');
    const bufs = []; let got = 0;
    for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; bufs.push(value); got += value.length; onProgress(at + got, i.size) }
    if (got !== size) throw Error('Download was cut short');
    const w = await h.createWritable({ keepExistingData: true });
    await w.truncate(at); await w.write({ type: 'write', position: at, data: new Blob(bufs) }); await w.close();
    at += size;
  }
}
export async function remove() { await llm?.exit(); llm = loading = null; try { await (await dir()).removeEntry(FILE) } catch {} }

const start = async gpu => {
  const w = new Wllama({ default: here('engine/wllama.wasm') }, { suppressNativeLog: true });
  const f = await (await (await dir()).getFileHandle(FILE)).getFile();
  await w.loadModel([f], { n_ctx: 2048, ...(gpu ? {} : { n_gpu_layers: 0 }) });
  llm = w; base = null;
  const t = await sort('the mug arrived smashed'), o = await sort('what time do you open');
  if (t.kind !== 'damaged' || o.kind !== 'other') throw Error('Self-check failed');
};
export const load = () => loading ??= (async () => {
  const key = 't4471-gpu', get = () => { try { return localStorage.getItem(key) } catch {} }, set = v => { try { localStorage.setItem(key, v) } catch {} };
  // Some phones crash while using the graphics chip. 'trying' still being there means the last go didn't finish.
  if (navigator.gpu && get() !== 'trying' && get() !== 'no') {
    set('trying');
    try { await start(true); set('yes'); return } catch (e) { console.warn('GPU not used:', e.message); set('no'); try { await llm?.exit() } catch {} llm = null }
  } else set('no');
  await start(false);
})().catch(e => { loading = null; throw e });
export const isLoaded = () => !!llm;

const NOTHINK = '<think>\n\n</think>\n\n';
const ASK = { d: 'Is the customer saying the item is broken, damaged, faulty or missing a part?', c: 'Is the customer saying they do not want the item any more, or do not like it?' };
async function lean(q, msg) {   // how strongly the model leans to yes over no
  const r = await llm.createCompletion({ prompt: `<|im_start|>user\n${q} Answer yes or no.\n\nCustomer: "${msg}"<|im_end|>\n<|im_start|>assistant\n${NOTHINK}`, max_tokens: 1, temperature: 0, logprobs: 30, n_probs: 30, cache_prompt: true });
  let y = -20, n = -20;
  for (const t of r.choices[0].logprobs?.content?.[0]?.top_logprobs ?? []) { const k = t.token.trim().toLowerCase(); if (k === 'yes') y = Math.max(y, t.logprob); if (k === 'no') n = Math.max(n, t.logprob) }
  return [y - n, r.usage];
}
const tidy = s => s.replace(/["<>|\n]+/g, ' ').slice(0, 400).trim();
export async function sort(msg) {
  const m = tidy(msg), [d, u1] = await lean(ASK.d, m), [c, u2] = await lean(ASK.c, m);
  return { kind: d - c > 0.7 ? 'damaged' : c >= 4.9 ? 'changed' : 'other', d, c, usage: addUse(u1, u2) };
}
export const addUse = (...us) => us.reduce((a, u) => ({ read: a.read + (u?.read ?? u?.prompt_tokens ?? 0), reused: a.reused + (u?.reused ?? u?.prompt_tokens_details?.cached_tokens ?? 0), wrote: a.wrote + (u?.wrote ?? u?.completion_tokens ?? 0) }), { read: 0, reused: 0, wrote: 0 });

const CASES = ['Customer: the mug has a chip in it\nDecision: refund approved, $12', 'Customer: I do not like the pan\nDecision: refund refused, because we do not refund change of mind', 'Customer: the kettle is broken\nDecision: refund refused, because it is past 30 days'];
export const STYLES = {
  Plain: ['Sorry your mug arrived chipped. I have refunded your $12, and it should reach you in 3 to 5 days.', "Sorry the pan was not right for you. I can't refund it, because we do not refund change of mind.", "Sorry about your broken kettle. I can't refund it, because it is past 30 days."],
  Formal: ['Dear customer, we apologise for the condition of your mug. A refund of $12 has been issued and will arrive within 3 to 5 days.', "Dear customer, we regret that the pan was unsuitable. We can't refund it, as we do not refund change of mind.", "Dear customer, we apologise for the trouble with your kettle. We can't refund it, as it is past 30 days."],
  Cheeky: ['Oh no, a chipped mug! That is no way to start a cuppa. Your $12 is on its way back, so give it 3 to 5 days.', "Ah, the pan and you were not meant to be! I can't refund it though, because we do not refund change of mind.", "Rough luck with that kettle! I can't refund it though, because it is past 30 days."]
};
async function stream(messages, max, onText) {
  let text = '', usage;
  for await (const p of await llm.createChatCompletion({ messages, max_tokens: max, temperature: 0, stream: true, stream_options: { include_usage: true }, cache_prompt: true, chat_template_kwargs: { enable_thinking: false } })) {
    if (p.usage) usage = p.usage;
    const d = p.choices?.[0]?.delta?.content; if (d) onText(text += d);
  }
  return { text: text.trim(), usage: addUse(usage) };
}
export const write = (msg, decision, style, onText) => stream([
  { role: 'system', content: 'You write short, kind replies for an online shop. Say exactly what the decision says.' },
  ...CASES.flatMap((c, i) => [{ role: 'user', content: c }, { role: 'assistant', content: STYLES[style][i] }]),
  { role: 'user', content: `Customer: ${tidy(msg)}\nDecision: ${decision}` }], 70, onText);
