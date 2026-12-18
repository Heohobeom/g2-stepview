import {create,move,display} from './steps.js'
import {connect} from './glasses.js'
const examples={
  핸드드립:'필터를 접어 드리퍼에 넣기\n필터를 헹구고 물 버리기\n원두 15g 넣고 저울 영점 맞추기\n물 30g 붓고 30초 뜸 들이기\n총 150g까지 천천히 붓기\n총 240g까지 붓고 드리퍼 빼기',
  '책상 정리':'책상 위 컵과 쓰레기 치우기\n서류를 보관과 처리로 나누기\n케이블 정리하기\n책상 닦기',
  '출장 준비':'신분증과 지갑 챙기기\n노트북과 충전기 넣기\nG2 케이스와 이어폰 챙기기\n예약 시간과 목적지 확인하기'
}
const $=q=>document.querySelector(q)
const key='stepview.v1'
let s=create(examples.핸드드립),refresh=()=>{}
try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(saved?.lines?.[saved.i] && saved.done.length===saved.lines.length)s=saved
}catch{}
function render(){
  $('pre').textContent=display(s)
  $('progress').max=s.lines.length
  $('progress').value=s.done.filter(Boolean).length
  $('#prev').disabled=s.i===0
  $('#next').disabled=s.i===s.lines.length-1
  $('#tap').textContent=s.done[s.i]?'완료 취소':'완료'
  try{localStorage.setItem(key,JSON.stringify(s))}catch{$('output').textContent='저장 공간을 사용할 수 없습니다.'}
  refresh()
}
function action(k){move(s,k);render()}
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>action(b.id)
$('textarea').value=s.lines.join('\n')
$('select').onchange=e=>{$('textarea').value=examples[e.target.value]??s.lines.join('\n')}
$('#save').onclick=()=>{
  try{s=create($('textarea').value)}catch(e){$('output').textContent=e.message;return}
  $('output').textContent=''
  render()
  window.scrollTo(0,0)
}
render()
connect(()=>display(s),action,msg=>$('#status').textContent=msg)
  .then(fn=>{refresh=fn}).catch(()=>$('#status').textContent='G2 미리보기')
