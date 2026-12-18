import {waitForEvenAppBridge, CreateStartUpPageContainer, TextContainerProperty,
  TextContainerUpgrade, OsEventTypeList as E} from '@evenrealities/even_hub_sdk'

export async function connect(read, action, status) {
  const bridge = await waitForEvenAppBridge()
  const id = {containerID:1, containerName:'glance'}
  const page = new CreateStartUpPageContainer({containerTotalNum:1,
    textObject:[new TextContainerProperty({...id,xPosition:0,yPosition:0,
      width:576,height:288,isEventCapture:1,content:read()})]})
  if (await bridge.createStartUpPageContainer(page) !== 0) throw Error('G2 초기화 실패')
  let queue = Promise.resolve()
  const refresh = () => {
    queue = queue.then(async () => {
      const ok = await bridge.textContainerUpgrade(new TextContainerUpgrade({...id,content:read()}))
      status(ok ? 'G2 연결됨' : 'G2 갱신 실패')
    }).catch(()=>status('G2 연결 확인 필요'))
  }
  bridge.onEvenHubEvent(event=>{
    const payload = event.sysEvent ?? event.textEvent
    if (!payload) return
    const type = payload.eventType ?? E.CLICK_EVENT
    if(type === E.DOUBLE_CLICK_EVENT) return bridge.shutDownPageContainer(1)
    if(type === E.CLICK_EVENT) action('tap')
    if(type === E.SCROLL_TOP_EVENT) action('prev')
    if(type === E.SCROLL_BOTTOM_EVENT) action('next')
  })
  status('G2 연결됨')
  refresh()
  return refresh
}
