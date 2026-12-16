// Book-first catch-up. Each profile owns its selections and daily budget.
const recovery = (() => {
  const levels = ['خارج الخطة','ما درسته','درسته ومش فاهمه','فاهمه وبدي أحل','متمكن منه'];
  const state = () => p().recovery ??= {minutes:60, rows:{}};
  const key = (s,t) => JSON.stringify([s,t]);
  let owner, list=[], active='', focus='', quiz=null;
  function topics(){
    const map=new Map();
    function add(s,t,l){
      if(!t || !subjects.includes(s)) return;
      const id=key(s,t);
      if(!map.has(id)) map.set(id,{id,s,t,unit:'',pages:'',flag:false});
      const a=map.get(id);
      if(l){
        a.unit ||= l.unit;
        if(l.source==='الكتاب الوزاري') a.pages ||= l.pages;
        a.flag ||= l.backlog && remaining(l)>0;
      }
    }
    for(const l of p().lessons) {
      if(['الكتاب الوزاري','تمارين الدرس','التصنيفي','شرح الدرس'].includes(l.source))
        add(l.subject,mqLessonTopic(l)||l.topic||l.name.split(' — ')[0],l);
    }
    for(const q of MQ_ITEMS) for(const t of q.L) add(MQ_EXAMS[q.x].subject,t);
    return [...map.values()].map((a,i)=>{
      const row=state().rows[a.id] || {level:a.flag?1:0};
      const qs=mqLessonQuestions(a.s,a.t);
      return {...a,i,row,qs};
    });
  }
  function tasks(a){
    const n=a.row.level;
    if(!n)return [];
    const out=[];
    if(n===1)out.push(['اقرأ الدرس وحدّد الأفكار الأساسية',25]);
    if(n<=2)out.push(['أعد حل أمثلة الكتاب وفسّر الخطوات',15]);
    if(n<=3){
      out.push(['حل تمارين نهاية الدرس',15]);
      if(a.qs.length)out.push(['حل من بنك الوزاري وراجع الإجابات',20]);
      out.push(['اختبر نفسك دون فتح الكتاب',5]);
    }
    return out;
  }
  function build(all,d){
    const jobs=[], seen=new Set(), notebook=mqState();
    for(const a of all){
      if(!a.row.level)continue;
      for(const q of a.qs){
        const k=mqKey(q), r=notebook[k];
        if(r?.wrong && !r.done && r.due<=today() && !seen.has(k)){
          jobs.push({a,label:'راجع خطأ سابقاً وسجّل النتيجة',m:5,q});
          seen.add(k);
        }
      }
    }
    for(const a of all){
      let paid=a.row.paid||0;
      for(const [label,m] of tasks(a)){
        if(paid<m)jobs.push({a,label,m:m-paid});
        paid=Math.max(0,paid-m);
      }
    }
    const days=[], cap=d.minutes;
    let left=Math.max(0,cap-(d.day===today()?d.used||0:0)), day=0;
    for(const job of jobs){
      let rest=job.m;
      while(rest>0){
        if(!left){day++;left=cap}
        const m=Math.min(left,rest);
        (days[day]??=[]).push({...job,m});
        rest-=m;left-=m;
      }
    }
    return days;
  }
  function change(i,level){
    const a=list[i];
    state().rows[a.id]={...a.row,level,paid:0};
    quiz=null;save();render();
  }
  function finish(i,m){
    const d=state(),a=list[i];
    if(!a||!Number.isInteger(m)||m<=0)return;
    if(d.day!==today()){d.used=0;d.day=today()}
    d.used+=m;
    const row=d.rows[a.id]={...a.row,paid:(a.row.paid||0)+m};
    if(row.paid>=tasks(a).reduce((v,x)=>v+x[1],0))row.level=4;
    save();render();
  }
  function show(i){
    focus=list[i]?.id||'';quiz=null;render();
    $('rcView')?.scrollIntoView({block:'start'});
  }
  function test(){
    const pool=[...new Set(list.filter(a=>a.row.level).flatMap(a=>a.qs))];
    for(let i=pool.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [pool[i],pool[j]]=[pool[j],pool[i]];
    }
    quiz=pool.slice(0,5);focus='';render();$('rcView').scrollIntoView();
  }
  function screen(){
    const d=state();
    if(!Number.isInteger(d.minutes)||d.minutes<5||d.minutes>720)d.minutes=60;
    if(owner!==p()){owner=p();focus="";quiz=null}
    list=topics();
    const days=build(list,d), selected=list.filter(a=>a.row.level);
    const totals=new Map();
    for(const j of days.flat()) totals.set(j.a.s,(totals.get(j.a.s)||0)+j.m);
    const sum=[...totals.values()].reduce((x,y)=>x+y,0);
    active=subjects.includes(d.subject)?d.subject:subjects[0];
    const end=d.end||'';
    const late=end?days.flatMap((jobs,i)=>mqAddDays(i)>=end?jobs:[]).reduce((v,j)=>v+j.m,0):0;
    const title=a=>`<b>${esc(a.s)} · ${esc(a.t)}</b>`;
    let html=`<section dir="rtl" style="overflow-wrap:anywhere"><h2>فكّ التراكمات</h2>
      <p>ابدأ من الكتاب، ثم جرّب أسئلة الوزاري. حدّد وضع كل درس لتبني خطة واحدة لكل المواد.</p>
      <div class="actions"><label>دقائق يوميًا<input type="number" min="5" max="720" value="${d.minutes}" onchange="if(this.value&&this.checkValidity())recovery.set('minutes',Number(this.value));else this.reportValidity()"></label>
      <label>موعد الامتحان (الدراسة قبله)<input type="date" value="${esc(end)}" onchange="recovery.set('end',this.value)"></label></div>
      <h3>${sum} دقيقة متبقية · ${days.length} يوم من اليوم</h3>
      ${[...totals].map(([s,m])=>`<span class="pill">${esc(s)} · ${m} د</span>`).join(' ')}
      ${late?`<p role="alert">الخطة بتتجاوز الموعد بـ ${late} دقيقة. زِد الوقت أو خفّف عدد الدروس.</p>`:''}
      <p><small>المدد تقديرية. خطة التعويض مستقلة عن جدول المدرسة، وبتتوزّع من جديد كل يوم.</small></p>
      <button onclick="recovery.test()">امتحنّي بتراكماتي</button>
      <button class="secondary" onclick="document.getElementById('rcList').scrollIntoView()">اختيار الدروس</button></section>`;
    const a=list.find(v=>v.id===focus);
    if(a||quiz){
      html+=`<section id="rcView"><button class="secondary" onclick="recovery.show(-1)">رجوع للخطة</button>`;
      if(a){
        html+=`<h3>${title(a)}</h3>${esc(a.unit||'')}
        <p>راجع التعريفات والقوانين والرسومات، ثم أعد حل الأمثلة وتمارين الدرس.</p>
        ${a.pages?`<p>ملاحظات المنهاج · ${esc(a.pages)}</p>`:''}
        <label>صفحات الكتاب حسب طبعتك<input maxlength="60" value="${esc(a.row.ref||'')}" onchange="recovery.note(${a.i},this.value)"></label>
        <h4>من الكتاب للوزاري · ${a.qs.length} سؤال</h4>
        ${a.qs.map(mqOneHtml).join('')||'ما في أسئلة مرتبطة بهذا الدرس حاليًا. حلّ أسئلة الكتاب.'}`;
      }else html+='<h3>اختبار ذاتي من الدروس المختارة</h3>'+(quiz.map(mqOneHtml).join('')||'اختر درسًا فيه أسئلة أولًا.');
      html+='</section>';
    }
    if(days.length&&!days[0])html+='<section>خلص وقت اليوم. بنكمل بكرا.</section>';
    html+=days.map((jobs,i)=>`<section><details ${i===0?'open':''}><summary><b>${i?mqAddDays(i):'مهمات اليوم'} · ${jobs.reduce((v,j)=>v+j.m,0)} د</b></summary>
      ${jobs.map(j=>`<p>${title(j.a)}<br>${j.label} · ${j.m} د</p>
      ${j.q?mqOneHtml(j.q):`<button class="secondary" onclick="recovery.show(${j.a.i})">الكتاب والوزاري</button>
      ${i||jobs.find(x=>x.a===j.a&&!x.q)!==j?'':`<button onclick="recovery.finish(${j.a.i},${j.m})">${j.label.startsWith('اختبر')?'أتقنت الدرس':'أنجزت الجزء'}</button>`}`}`).join('')}</details></section>`).join('');
    html+=`<section id="rcList"><h3>وين وصلت؟ · ${selected.length} درس محدّد</h3>
      <select aria-label="المادة" onchange="recovery.set('subject',this.value)">${subjects.map(s=>`<option ${s===active?'selected':''}>${esc(s)}</option>`).join('')}</select>
      <p>الدروس من ملفك وبنك الأسئلة. أضف أي درس ناقص من «بناء المنهاج».</p>
      ${list.filter(a=>a.s===active).map(a=>`<div style="border-top:1px solid var(--line);padding:14px 0">
      <small>${esc(a.unit||'')}</small><br><b>${esc(a.t)}</b>
      <select aria-label="${esc(a.t)}" onchange="recovery.change(${a.i},this.selectedIndex)">${levels.map((l,i)=>`<option ${i===a.row.level?'selected':''}>${l}</option>`).join('')}</select>
      <button class="secondary" onclick="recovery.show(${a.i})">الكتاب والوزاري (${a.qs.length})</button></div>`).join('')}</section>`;
    return html;
  }
  return {screen,change,finish,test,show,build,topics,
    note(i,ref){const a=list[i];a.row.ref=ref;state().rows[a.id]=a.row;save()},
    set(k,v){state()[k]=v;save();render()}
  };
})();
pages.recovery='فكّ التراكمات';
const beforeRecovery=render;
render=function(){
  beforeRecovery();
  if(page==='recovery')$('app').innerHTML=recovery.screen();
  if(page==='today')$('app').insertAdjacentHTML('afterbegin','<section><button onclick="go(\'recovery\')">فكّ التراكمات</button> من الكتاب للوزاري</section>');
};
render();
