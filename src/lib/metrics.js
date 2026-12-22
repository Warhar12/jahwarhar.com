// Impact numbers, read from public/data/metrics.json when the site is built.
// Citations, h-index and works update by themselves every week; edit the rest in that file.
import m from '../../public/data/metrics.json';
const SHOW = 'scholar'; // 'scholar' = Google Scholar figures, 'openalex' = OpenAlex figures
const s = SHOW === 'scholar';
const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-US') : v);
const val = {
  citations: s ? m.scholar_citations : m.citations,
  h_index: s ? m.scholar_h_index : m.h_index,
  i10_index: s ? m.scholar_i10_index : m.i10_index,
  tiktok_followers: m.tiktok_followers,
  tiktok_likes: m.tiktok_likes,
  grants_count: m.grants_count,
  grants_active: m.grants_active,
  grants_rm_m: 'RM' + (m.grants_total_rm / 1e6).toFixed(2) + 'M',
  grants_rm_j: 'RM' + (m.grants_total_rm / 1e6).toFixed(2) + 'J',
  citations_source: s ? 'Google Scholar' : 'OpenAlex',
  updated: new Date(m.updated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
};
export const metric = (k) => fmt(val[k]);
