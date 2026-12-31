const screenId=Number(document.body.dataset.screen), params=new URLSearchParams(location.search)
let recipient=location.hash==='#sent'?'':'nour@example.com'
let ar=params.has('ar'), dark=params.has('dark'), editing=false, waitUntil=0
const $=q=>document.querySelector(q), t=(en,arabic)=>ar?arabic:en
const paths=['index','SCR-001-sign-in','SCR-002-register','SCR-003-verify']
const screens={
 "4": [
  "SCR-004-recover",
  "Forgot your password?",
  "نسيت كلمة المرور؟",
  "Enter your email to request a reset link.",
  "اكتب بريدك الإلكتروني لطلب رابط استعادة كلمة المرور."
 ],
 "5": [
  "SCR-005-receipt",
  "Check your inbox",
  "راجع صندوق الوارد",
  "If your account is eligible, we’ll email you the next steps. Check your spam folder too.",
  "لو حسابك مؤهل، هنبعتلك الخطوات على بريدك. راجع البريد غير المرغوب فيه كمان."
 ],
 "6": [
  "SCR-006-reset",
  "Choose a new password",
  "اختار كلمة مرور جديدة",
  "Use at least 10 characters. This link works once and expires after 30 minutes.",
  "استخدم 10 أحرف على الأقل. الرابط صالح لمرة واحدة لمدة 30 دقيقة."
 ],
 "7": [
  "SCR-007-reset-done",
  "Password changed",
  "تم تغيير كلمة المرور",
  "All previous sessions have ended. Sign in again with your new password.",
  "كل الجلسات السابقة انتهت. سجّل الدخول تاني بكلمة المرور الجديدة."
 ],
 "8": [
  "SCR-008-challenge",
  "Enter your verification code",
  "أدخل رمز التحقق",
  "Open your authenticator app and enter the current code.",
  "افتح تطبيق المصادقة واكتب الرمز الحالي."
 ],
 "9": [
  "SCR-009-google",
  "Continue with Google",
  "المتابعة باستخدام Google",
  "Preview the return from Google using a fictional account. No connection will be made.",
  "جرّب الرجوع من Google بحساب تجريبي من غير اتصال حقيقي."
 ],
 "10": [
  "SCR-010-link-google",
  "Link your Google account",
  "ربط حساب Google",
  "Account settings · Sign-in methods",
  "إعدادات الحساب · طرق تسجيل الدخول"
 ],
 "11": [
  "SCR-011-invalid-link",
  "This link is no longer valid",
  "الرابط لم يعد صالحًا",
  "The link has expired, was used or was replaced. Use the latest email or request a new link.",
  "الرابط انتهت صلاحيته أو اتستخدم أو اتبدّل. افتح أحدث رسالة أو اطلب رابط جديد."
 ],
 "12": [
  "SCR-012-verified",
  "Email verified",
  "تم تأكيد البريد",
  "Your address is confirmed. You can now sign in to Nasaq.",
  "بريدك اتأكد. تقدر تسجّل الدخول في نَسَق."
 ],
 "13": [
  "SCR-013-signed-in",
  "You’re signed in",
  "تم تسجيل الدخول",
  "Your sign-in is complete. This preview ends before workspace selection.",
  "اكتمل تسجيل الدخول. المعاينة بتنتهي قبل اختيار مساحة العمل."
 ],
 "14": [
  "SCR-014-access-lost",
  "Access unavailable",
  "الوصول غير متاح",
  "This page is no longer available to you. Sign in again to check access.",
  "الصفحة دي لم تعد متاحة ليك. سجّل الدخول تاني للتحقق من صلاحياتك."
 ],
 "15": [
  "SCR-015-retry",
  "Connection interrupted",
  "الاتصال انقطع",
  "We couldn’t confirm the result. Check your connection and try again.",
  "مقدرناش نتأكد من النتيجة. راجع اتصالك وحاول تاني."
 ]
}
for(const row of Object.values(screens))paths.push(row[0])
function url(n){return (screenId?(n?'':'../'):(n?'screens/':''))+paths[n]+'.html?'+[ar?'ar':'',dark?'dark':''].filter(Boolean).join('&')}
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
function render(){
 const saved=Array.from(document.querySelectorAll('input'),f=>[f.id,f.value])
 const n=screenId, reg=n===2, verify=n===3
 const names=[t('Account access','الدخول للحساب'),t('Welcome back','أهلًا بعودتك'),t('Create your account','أنشئ حسابك'),t('Check your email','راجع بريدك الإلكتروني')]
 for(const row of Object.values(screens))names.push(t(row[1],row[2]))
 document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr'
 document.body.classList.toggle('dark',dark);document.title=names[n]+' · '+t('Nasaq','نَسَق')
 $('header').innerHTML='<a class="brand" href="'+url(0)+'"><img width="30" height="30" alt="" src="'+(n?'../':'')+'assets/nasaq-mark-'+(dark?'dark':'light')+'.svg">'+t('Nasaq','نَسَق')+'</a><nav><button id="lang">'+t('العربية','English')+'</button><button id="theme">'+(dark?t('Light','فاتح'):t('Dark','داكن'))+'</button></nav>'
 $('#lang').onclick=()=>{ar=!ar;render()};$('#theme').onclick=()=>{dark=!dark;render()}
 $('footer').innerHTML='<a href="'+url(0)+'">'+t('All screens','كل الشاشات')+'</a><span>'+t('Prototype · Use fictional data only','نموذج تجريبي · استخدم بيانات وهمية فقط')+'</span><bdi>'+(n?'SCR-'+String(n).padStart(3,'0'):'R1')+'</bdi>'
 let content='<h1>'+names[n]+'</h1>'
 const hints={mail:t('name@example.com','أدخل بريدك الإلكتروني'),full:t('Your full name','اكتب اسمك بالكامل'),pass:t('Enter your password','أدخل كلمة المرور')}
 const field=(id,label,type)=>'<label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" '+'placeholder="'+hints[id]+'" dir="'+(id==='mail'?'ltr':id==='full'?'auto':ar?'rtl':'ltr')+'"'+' autocomplete="off" required aria-describedby="'+id+'-err"><small role="alert" class="err" id="'+id+'-err"></small>'
 const email=field('mail',t('Email address','البريد الإلكتروني'),'email')
 if(n===1||reg)content+='<p>'+ (reg?t('Get started with Nasaq.','ابدأ استخدام نَسَق.'):t('Sign in to your Nasaq account.','سجّل الدخول لحسابك في نَسَق.'))+'</p><button class="btn" id="google"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#4285f4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.3h6a5 5 0 0 1-2.2 3.3l3.6 2.7c2.1-2 3.2-4.7 3.2-8"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.7c-3.7 2.4-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23"/><path fill="#fbbc05" d="M5.9 14.1a7 7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8z"/><path fill="#ea4335" d="M12 5.4c1.7 0 3.1.6 4.3 1.7l3.2-3.2A11 11 0 0 0 2.2 7.1l3.7 2.8A6.5 6.5 0 0 1 12 5.4"/></svg>'+t('Continue with Google','المتابعة باستخدام Google')+'</button><div class="sep">'+t('or use email','أو بالبريد الإلكتروني')+'</div><form novalidate autocomplete="off">'+(reg?field('full',t('Full name','الاسم بالكامل'),'text'):'')+email+field('pass',t('Password','كلمة المرور'),'password')+(reg?'<small>'+t('At least 10 characters','10 أحرف على الأقل')+'</small>':'<div class="row"><button type="button" id="forgot">'+t('Forgot password?','نسيت كلمة المرور؟')+'</button></div>')+'<button class="btn primary">'+(reg?t('Create account','إنشاء حساب'):t('Sign in','تسجيل الدخول'))+'</button></form><p class="center">'+(reg?t('Already registered?','عندك حساب؟'):t('New to Nasaq?','جديد على نَسَق؟'))+' <a href="'+url(reg?1:2)+'">'+(reg?t('Sign in','سجّل الدخول'):t('Create account','أنشئ حساب'))+'</a></p>'
 if(verify) content='<span class="stamp">'+icon('M3 5h18v14H3z M3 6l9 7 9-7')+'</span>'+content+'<p>'+t('Open the latest link sent to ','افتح آخر رابط بعتناه إلى ')+'<bdi id="recipient"></bdi></p><p>'+t('The link expires after 24 hours. Check your spam folder if it is missing.','الرابط صالح لمدة 24 ساعة. لو الرسالة مش موجودة، راجع البريد غير المرغوب فيه.')+'</p>'+(editing?'<form novalidate>'+email+'<button class="btn primary">'+t('Send a new link','إرسال رابط جديد')+'</button></form>':'<button class="btn primary" id="resend"></button>')+'<div class="row"><button id="edit">'+(editing?t('Cancel','إلغاء'):t('Change email','تعديل البريد'))+'</button><a href="'+url(1)+'">'+t('Sign out','تسجيل الخروج')+'</a></div>'
 const link=(id,text,hash='',primary=false)=>'<a class="'+(primary?'btn primary':'secondary')+'" href="'+url(id)+hash+'">'+text+'</a>'
 const action=(id,en,arab,hash='')=>link(id,t(en,arab),hash,true)
 const back=link(1,t('Back to sign in','العودة لتسجيل الدخول'))
 const preview=body=>'<details><summary>'+t('Preview options','خيارات المعاينة')+'</summary>'+body+'</details>'
 const form=(fields,en,arab)=>'<form novalidate autocomplete="off">'+fields+'<button class="btn primary">'+t(en,arab)+'</button></form>'
 const state=location.hash.slice(1)
 if(!n)content='<h1>'+names[0]+'</h1><p>'+t('Select a screen to review.','اختار شاشة للمراجعة.')+'</p><div class="directory">'+paths.slice(1).map((_,j)=>'<a class="item" href="'+url(j+1)+'"><b>'+String(j+1).padStart(2,'0')+'</b>'+names[j+1]+'</a>').join('')+'</div><small>'+t('All screens approved','\u062a\u0645 \u0627\u0639\u062a\u0645\u0627\u062f \u0643\u0644 \u0627\u0644\u0634\u0627\u0634\u0627\u062a')+'</small>'
 if(n===1){
  if(state==='original')content='<p class="notice">'+t('Sign in with your original password to link Google in settings.','سجّل الدخول بكلمة المرور الأصلية لربط Google من الإعدادات.')+'</p>'+content
  content+=preview('<select id="scenario" aria-label="'+t('Sign-in outcome','نتيجة الدخول')+'">'+[t('Protected account','حساب محمي'),t('No second factor','بدون تحقق إضافي'),t('Invalid credentials','بيانات غير صحيحة'),t('Connection interrupted','انقطاع الاتصال')].map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>')
 }
 if(verify&&!editing)content+=preview(link(12,t('Open verification link','فتح رابط التأكيد'))+link(11,t('Expired link','رابط منتهي')))
 if(n>=4){
  const symbol=n===8||n===6?'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3':n===4||n===5?'M3 5h18v14H3z M3 6l9 7 9-7':n===11||n>=14?'M12 8v5m0 3v.2M12 2a10 10 0 1 0 .01 0':'M4 12l5 5L20 6'
  content='<span class="stamp">'+icon(symbol)+'</span>'+content+'<p>'+t(screens[n][3],screens[n][4])+'</p>'
  switch(n){
   case 4:content+=form(email,'Send reset link','إرسال رابط الاستعادة')+back;break
   case 5:content+=action(1,'Back to sign in','العودة لتسجيل الدخول')+link(4,t('Request again','طلب رابط جديد'))+preview(link(6,t('Open email link','فتح رابط الرسالة'))+link(11,t('Expired reset link','رابط منتهي'),'#reset')+'<p>'+t('Google-only mailbox: recover access through Google.','رسالة خاصة بحساب Google فقط‌، استعد الوصول من خلال Google.')+'</p>');break
   case 6:content+=form(field('pass',t('New password','كلمة المرور الجديدة'),'password'),'Update password','تغيير كلمة المرور')+back+preview(link(11,t('Used link','رابط مستخدم'),'#reset'));break
   case 7:case 12:case 14:content+=action(1,'Sign in','تسجيل الدخول');break
   case 8:content+=form('<label for="code">'+t('Verification code','رمز التحقق')+'</label><input id="code" dir="ltr" inputmode="numeric" placeholder="000000" autocomplete="off" aria-describedby="code-err"><small class="err" id="code-err" role="alert"></small>','Verify','تحقق')+link(1,t('Cancel','إلغاء'))+preview('<bdi>123456</bdi>');break
   case 9:content+='<p class="notice"><bdi>nour@example.com</bdi></p>'+action(8,'Continue with linked account','متابعة بالحساب المرتبط','#google')+link(1,t('Cancel','إلغاء'))+preview(link(13,t('New verified account','حساب جديد مؤكّد'),'#google')+link(3,t('Unverified email','بريد غير مؤكّد'),'#sent')+link(1,t('Existing account, not linked','حساب موجود غير مرتبط'),'#original'));break
   case 10:content+='<p class="notice"><bdi>nour@example.com</bdi></p>'+(state==='linked'?'<p>'+t('Google linked successfully.','تم ربط Google بنجاح.')+'</p>'+action(1,'Sign out','تسجيل الخروج'):action(10,'Confirm Google link','تأكيد ربط Google','#linked')+link(13,t('Cancel','إلغاء')));break
   case 11:content+=state==='reset'?action(4,'Request a new link','طلب رابط جديد'):action(3,'Return to email verification','العودة لتأكيد البريد');break
   case 13:content+=action(1,'Sign out','تسجيل الخروج')+(state==='google'?'':link(10,t('Settings · Link Google','الإعدادات · ربط Google')))+preview(link(14,t('Access lost','فقدان الوصول')));break
   case 15:content+=action(1,'Try again','حاول تاني')+preview(link(14,t('Access lost on retry','فقدان الوصول عند المحاولة')));break
  }
 }
 const scene='<aside aria-hidden="true"><div><strong>'+t('Make space for focus.','مساحة أهدأ للتركيز.')+'</strong><p>'+t('Your tasks, plans and team, in one place.','مهامك وخططك وفريقك، في مكان واحد.')+'</p></div><img alt="" src="'+(n?'../':'')+'assets/'+(dark?'night':'day')+'.svg"></aside>'
 $('main').innerHTML=scene+'<article>'+content+'<div role="status"></div></article>'
 for(const [id,value] of saved)if($('#'+id))$('#'+id).value=value
 if(verify)$('#recipient').textContent=recipient||t('your registration email','بريد التسجيل')
 if($('#pass')){
  const wrap=document.createElement('div');wrap.className='password'
  const pass=$('#pass');pass.before(wrap);wrap.append(pass)
  const eye=document.createElement('button');eye.type='button';eye.setAttribute('aria-label',t('Show password','إظهار كلمة المرور'));eye.setAttribute('aria-pressed','false')
  eye.innerHTML=icon('M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0')
  eye.onclick=()=>{pass.type=pass.type==='password'?'text':'password';eye.setAttribute('aria-pressed',String(pass.type==='text'));pass.focus()}
  wrap.append(eye)
 }
 const note=msg=>$('[role=status]').textContent=msg
 if($('#google'))$('#google').onclick=()=>location.href=url(9)
 if($('#forgot'))$('#forgot').onclick=()=>location.href=url(4)
 if(verify){$('#edit').onclick=()=>{editing=!editing;render();($('#mail')||$('#edit')).focus()};if($('#resend'))$('#resend').onclick=resend;tick()}
 if($('form'))$('form').onsubmit=e=>{
  e.preventDefault();let first
  for(const f of document.querySelectorAll('input')){
   const invalid=!f.value.trim()||!f.validity.valid||((reg||n===6)&&f.id==='pass'&&Array.from(f.value).length<10)
   f.setAttribute('aria-invalid',String(invalid))
   $('#'+f.id+'-err').textContent=invalid?(f.id==='mail'?t('Enter a valid email.','اكتب بريد إلكتروني صحيح.'):(reg||n===6)&&f.id==='pass'?t('Use at least 10 characters.','استخدم 10 أحرف على الأقل.'):t('Required field','الحقل مطلوب')):''
   if(invalid&&!first)first=f
  }
  if(first){first.focus();return}
  if(n===4||n===6){$('.primary').disabled=true;note(t('Please wait…','لحظة من فضلك…'));setTimeout(()=>location.href=url(n+1),300)}
  else if(n===8){
   if($('#code').value.trim()!=='123456'){$('#code-err').textContent=t('Invalid code. Try again.','الرمز غير صحيح. حاول تاني.');$('#code').setAttribute('aria-invalid','true');$('#code').focus();return}
   location.href=url(state==='original'?10:13)+(state==='google'?'#google':'')
  }
  else if(n===1&&$('#scenario').value!=='2'){location.href=url([8,13,1,15][$('#scenario').value])+(state==='original'?'#original':'')}
  else if(reg){$('.primary').disabled=true;note(t('Creating demo account…','جارٍ إنشاء الحساب التجريبي…'));setTimeout(()=>location.href=url(3)+'#sent',350)}
  else if(verify){recipient=$("#mail").value;editing=false;render();resend()}
  else note(t('Sign-in failed. Check your details and try again.','تعذّر تسجيل الدخول. راجع بياناتك وحاول مرة تانية.'))
 }
}
function resend(){waitUntil=Date.now()+60000;tick();$('[role=status]').textContent=t('New link simulated. The previous link is no longer valid.','تمت محاكاة إرسال رابط جديد. الرابط السابق لم يعد صالحًا.')}
function tick(){const b=$('#resend');if(!b)return;const left=Math.max(0,Math.ceil((waitUntil-Date.now())/1000));b.disabled=left>0;b.textContent=left?t('Resend in '+left+'s','إعادة الإرسال بعد '+left+' ثانية'):t('Resend email','إعادة إرسال الرسالة')}
if(location.hash==='#sent')waitUntil=Date.now()+60000
render();if(screenId===3)setInterval(tick,1000)
window.addEventListener('hashchange',render)
