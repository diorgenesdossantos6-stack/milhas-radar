import assert from 'node:assert/strict';
import { filtrarVigentes } from '../src/livelo.mjs';

const agora = new Date('2026-12-28T01:00:00Z');
const lista = [
  { id: 'semPrazo', ate: null },
  { id: 'vencida', ate: '2026-12-20T00:00:00Z' },
  { id: 'valida', ate: '2027-01-10T00:00:00Z' }
];
const ids = (lidoEm) => filtrarVigentes(lista, lidoEm, agora).map((p) => p.id);

assert.deepEqual(ids('2026-12-28T00:50:00Z'), ['semPrazo', 'valida'], 'leitura recente mantem a sem prazo');
assert.deepEqual(ids('2026-12-27T01:00:00Z'), ['semPrazo', 'valida'], 'falha curta nao apaga a lista');
assert.deepEqual(ids('2026-12-10T02:14:32Z'), ['valida'], 'leitura antiga tira a sem prazo');
assert.deepEqual(ids(null), ['valida'], 'sem data de leitura, so o que tem prazo');
assert.deepEqual(filtrarVigentes(undefined, null, agora), []);
console.log('livelo: ok');
