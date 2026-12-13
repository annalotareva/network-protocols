const $=s=>document.querySelector(s), main=$('main'),find=n=>records.find(r=>r.name===n)
const groups=['Веб','Транспорт','Сеть','Доступ','Защита','Медиа','Почта','Файлы','Промышленность']
const href=n=>'#'+encodeURIComponent(n)
function menu(q=''){
$('#list').innerHTML=groups.map((g,k)=>{
let items=records.filter(r=>r.group===g&&[r.name,r.full,r.port,r.desc,g].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
return items.length?`<details open><summary>${g}</summary>${items.map(r=>`<a href="${href(r.name)}" class="${r===current?'on':''}">${r.name}</a>`).join('')}</details>`:''}).join('')||'Ничего не найдено'
}
let current
$('input').oninput=e=>menu(e.target.value)
document.onkeydown=e=>{if(e.key==='/'&&e.target!==$('input')){e.preventDefault();$('#catalog').classList.add('open');$('input').focus()}}
$('#toggle').onclick=()=>$('#catalog').classList.toggle('open')
$('#list').onclick=e=>{if(e.target.closest('a'))$('#catalog').classList.remove('open')}
const links=a=>'<div class="links">'+a.map(n=>`<a href="${href(n)}">${n} ↗</a>`).join('')+'</div>'
const routes=[
['Как открывается страница','После подключения к точке доступа DHCP сообщает настройки сети. DNS возвращает адрес сайта. TCP устанавливает соединение, TLS проверяет сервер, затем браузер передаёт HTTP внутри защищённого канала. При повторном посещении часть шагов может быть уже выполнена.',['Wi-Fi','DHCP','DNS','TCP','TLS/SSL','HTTPS']],
['Что меняет HTTP/3','Если браузер знает о поддержке HTTP/3, он может передавать запросы по QUIC поверх UDP. QUIC объединяет установку транспорта с TLS 1.3. В опыте запрос ушёл через один RTT вместо двух после получения адреса.',['UDP','QUIC','TLS/SSL','HTTPS']],
['Как письмо попадает на телефон','SMTP передаёт письмо между серверами по адресу, найденному через MX. Затем IMAP синхронизирует серверную папку, а POP3 позволяет скачать локальную копию. Для получения достаточно одного из этих двух протоколов.',['DNS','SMTP','IMAP','POP3']],
['Почему видео не останавливается при потере','SIP управляет вызовом, а WebRTC описывает другой способ организации связи. Оба сценария отделяют установку связи от передачи медиа. В примере UDP следующий фрагмент звука можно обработать сразу. TCP в аналогичной ситуации ждёт восстановления пропуска.',['SIP','WebRTC','UDP','TCP']],
['Кто видит содержимое запроса','DoH скрывает вопрос на пути до резолвера. DNSSEC подтверждает происхождение записи. HTTPS защищает обмен до точки завершения TLS. В примере обратного прокси именно там запрос становится читаемым для посредника.',['DNS over HTTPS','DNSSEC','HTTPS','Reverse Proxy']],
['Как пакет покидает локальную сеть','Ethernet доставляет кадр шлюзу. IP задаёт адрес получателя, а BGP помогает маршрутизаторам разных сетей узнать пути к его префиксу. По ответам ICMP можно проследить переходы. Обмен BGP обычно уже прошёл к моменту отправки пакета.',['Ethernet','IP','BGP','ICMP']]]
function render(){
  const name=decodeURIComponent(location.hash.slice(1))
  const r=current=find(name)||(['compare','routes'].includes(name)?null:records[0])
  document.title=(r?r.name:name==='routes'?'Связи':'Сравнение')+' · Сетевые протоколы'
  document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('on',i===(r?0:name==='routes'?2:1)))
  $('input').value=''
  menu()
  $('#catalog').classList.remove('open')
  if(r){
    main.innerHTML=`<article>
      <div class="meta">${r.group} <span> / </span> ${r.port}</div>
      <h1>${r.name}</h1><div class="full">${r.full}</div>
      <p class="lead">${r.desc}</p>
      <h2>Как проходит обмен</h2>
      <ol>${r.steps.map(([title,content])=>`<li><h3>${title}</h3><p>${content}</p></li>`).join('')}</ol>
      <section class="result"><h2>Результат · ${r.result}</h2><p>${r.analysis}</p></section>
      <h3>Связанные темы</h3>${links(r.links)}
    </article>`
  }else if(name==='routes'){
    main.innerHTML='<h1>Связи протоколов</h1><p class="lead">Как несколько протоколов вместе решают одну задачу.</p>'+routes.map(([title,content,related])=>`<section><h2>${title}</h2><p>${content}</p>${links(related)}</section>`).join('')
  }else{
    main.innerHTML=`<h1>Сравнение</h1><p class="lead">В журнале симулятора одна запись может объединять несколько пакетов. Поэтому по числу строк нельзя судить о скорости передачи.</p>
    <div class="scroll"><table><thead><tr><th>Сценарий</th><th>Записей</th><th>Результат</th></tr></thead>
    <tbody>${records.map(x=>`<tr><td><a href="${href(x.name)}">${x.name}</a></td><td>${x.count}</td><td>${x.result}</td></tr>`).join('')}</tbody></table></div>`
  }
  main.insertAdjacentHTML('beforeend','<footer>По материалам <a href="https://protocol-explorer-alpha.vercel.app/" target="_blank" rel="noopener">Protocol Explorer ↗</a>. Значения относятся к учебным сценариям симулятора. Этапы сгруппированы по смыслу.</footer>')
  window.scrollTo(0,0)
  const active=$('#list .on')
  if(active&&active.offsetParent)$('aside').scrollTop=Math.max(0,active.offsetTop-$('aside').clientHeight+85)
}
window.onhashchange=render
render()
