(function(){
var S=[
{id:"cut",n:"Classic haircut",m:40,p:32,d:"Scissors and clippers, finished with product."},
{id:"fade",n:"Skin fade",m:45,p:38,d:"Tight blend from skin up with a razor line."},
{id:"kid",n:"Junior cut, under 12",m:30,p:24,d:"Quick and patient. Lollipop optional."},
{id:"beard",n:"Beard trim and shape",m:25,p:22,d:"Line-up, taper and a hot towel."},
{id:"shave",n:"Hot towel shave",m:40,p:36,d:"Straight razor, two towels, aftershave balm."},
{id:"combo",n:"Cut and beard",m:60,p:52,d:"Any haircut plus a full beard trim."},
{id:"full",n:"The Full Marlow",m:85,p:78,d:"Cut, beard, hot towel shave and a scalp massage."}];
var B=[{id:"any",n:"First available"},{id:"dante",n:"Dante"},{id:"priya",n:"Priya"},{id:"jonas",n:"Jonas"}];
var code={any:0,dante:1,priya:2,jonas:3};
var $=function(s){return document.querySelector(s)};
var st={s:null,b:"any",d:null,t:null};
var days=[];
for(var i=0;days.length<7;i++){var x=new Date();x.setDate(x.getDate()+i);if(x.getDay()>=2)days.push(x)}
var dl=function(x,i){var n=new Date();if(x.toDateString()===n.toDateString())return"Today";return x.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})};
var tf=function(t){var h=Math.floor(t/60),m=t%60;return(h%12||12)+":"+(m<10?"0":"")+m+" "+(h<12?"am":"pm")};
$("#menu").innerHTML=S.map(function(s){return'<li><div><b>'+s.n+'</b><span class="d">'+s.d+'</span></div><i class="dots"></i><span class="mt">'+s.m+' min</span><span class="mp">$'+s.p+'</span></li>'}).join("");
var today=new Date().getDay();var tr=document.querySelector('tr[data-d="'+today+'"]');if(tr)tr.className="today";
function chip(txt,sub,on,fn,dis){var b=document.createElement("button");b.type="button";b.className="chip";b.setAttribute("aria-pressed",on?"true":"false");b.textContent=txt;if(sub){var s=document.createElement("small");s.textContent=sub;b.appendChild(s)}b.disabled=!!dis;b.onclick=fn;return b}
function slots(){
 if(st.d===null)return[];var x=days[st.d],w=x.getDay(),o=(w===6?8:9)*60,c=(w===6?17:19)*60-60,out=[],now=new Date(),isT=x.toDateString()===now.toDateString(),nm=now.getHours()*60+now.getMinutes()+30;
 for(var t=o,k=0;t<=c;t+=30,k++){var taken=st.b==="any"?(k*7+x.getDate()*3)%7===0:(k*7+x.getDate()*3+code[st.b]*5)%4===0;if(isT&&t<nm)taken=true;out.push({t:t,taken:taken})}
 return out}
function render(){
 var fs=$("#fs");fs.innerHTML="";S.forEach(function(s){fs.appendChild(chip(s.n,"$"+s.p+", "+s.m+" min",st.s===s.id,function(){st.s=s.id;render()}))});
 var fb=$("#fb");fb.innerHTML="";B.forEach(function(b){fb.appendChild(chip(b.n,"",st.b===b.id,function(){st.b=b.id;render()}))});
 var fd=$("#fd");fd.innerHTML="";days.forEach(function(d,i){fd.appendChild(chip(dl(d,i),"",st.d===i,function(){st.d=i;st.t=null;render()}))});
 var ft=$("#ft");ft.innerHTML="";var sl=slots();
 if(!sl.length){var p=document.createElement("p");p.textContent="Choose a day to see open times.";p.style.opacity=".75";ft.appendChild(p)}
 sl.forEach(function(o){if(o.taken&&st.t===o.t)st.t=null;ft.appendChild(chip(tf(o.t),"",st.t===o.t,function(){st.t=o.t;render()},o.taken))});
 var sv=S.filter(function(s){return s.id===st.s})[0],br=B.filter(function(b){return b.id===st.b})[0];
 $("#s1").textContent=sv?sv.n+" ("+sv.m+" min)":"Not chosen";
 $("#s2").textContent=br.n;
 $("#s3").textContent=(st.d!==null&&st.t!==null)?dl(days[st.d])+" at "+tf(st.t):"Not chosen";
 $("#s4").textContent="$"+(sv?sv.p:0)}
$("#go").onclick=function(){
 var miss=[];if(!st.s)miss.push("a service");if(st.d===null||st.t===null)miss.push("a day and time");
 var n=$("#nm").value.trim(),p=$("#ph").value.trim();if(!n)miss.push("your name");if(!p)miss.push("your mobile number");
 if(miss.length){$("#msg").textContent="Still needed: "+miss.join(", ")+".";return}
 var sv=S.filter(function(s){return s.id===st.s})[0],br=B.filter(function(b){return b.id===st.b})[0];
 var ref="MP-"+(1000+Math.floor(Math.random()*9000));
 $("#dh").textContent="You’re booked, "+n.split(" ")[0]+".";
 $("#dp").textContent=sv.n+" with "+(st.b==="any"?"the first available barber":br.n)+" on "+dl(days[st.d])+" at "+tf(st.t)+". Pay in the shop, $"+sv.p+". Reference "+ref+". This is a demo, so nothing was actually sent.";
 $("#sumbox").style.display="none";$("#done").style.display="block"};
$("#again").onclick=function(){st={s:null,b:"any",d:null,t:null};$("#nm").value="";$("#ph").value="";$("#msg").textContent="";$("#done").style.display="none";$("#sumbox").style.display="block";render()};
render();
})();