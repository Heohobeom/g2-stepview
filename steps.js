export function create(value){
  const lines=value.split('\n').map(x=>x.trim()).filter(Boolean)
  if(!lines.length || lines.length>60 || lines.some(x=>[...x].length>32))
    throw Error('1~60단계, 한 줄에 32자까지 입력하세요.')
  return {lines,i:0,done:lines.map(()=>false)}
}
export function move(s,key){
  if(key==='tap'){
    s.done[s.i]=!s.done[s.i]
    if(s.done[s.i]){
      const next=s.done.indexOf(false,s.i+1)
      const pending=next<0?s.done.indexOf(false):next
      if(pending>=0)s.i=pending
    }
  } else s.i=Math.max(0,Math.min(s.lines.length-1,s.i+(key==='next'?1:-1)))
}
export function display({lines,i,done}){
  const count=done.filter(Boolean).length
  const next=done.indexOf(false,i+1)
  const j=next<0?done.indexOf(false):next
  const hint=j<0?'모두 완료했습니다':j===i?'마지막 남은 단계':'다음  '+[...lines[j]].slice(0,13).join('')+([...lines[j]].length>13?'…':'')
  return [(i+1)+' / '+lines.length+'    '+(done[i]?'완료':'진행 중')+'    남음 '+(lines.length-count),'', [...lines[i]].slice(0,16).join(''),[...lines[i]].slice(16).join(''),hint].join('\n')
}
