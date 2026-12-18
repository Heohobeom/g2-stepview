import test from 'node:test'
import assert from 'node:assert/strict'
import {create,move,display} from './steps.js'
test('blank lines and limits',()=>{
  assert.deepEqual(create(' 가 \n\n 나').lines,['가','나'])
  for(const v of ['','가'.repeat(33),'가\n'.repeat(61)])assert.throws(()=>create(v))
})
test('bounds, skip, return to pending, undo and resume',()=>{
  const s=create('가\n나')
  for(const k of ['prev','next','next','tap']) move(s,k)
  assert.equal(s.i,0)
  move(s,'tap')
  assert.match(display(s),/모두 완료/)
  move(s,'tap')
  assert.match(display(JSON.parse(JSON.stringify(s))),/남음 1/)
})
