(() => {
"use strict";
const $=id=>document.getElementById(id);
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const today=()=>new Date().toLocaleDateString("en-CA");
const set=(el,v)=>{if(el)el.textContent=String(v)};
document.querySelectorAll("[data-open-page]").forEach(b=>b.addEventListener("click",()=>{if(typeof openPage==="function")openPage(b.dataset.openPage)}));

let count=Number(read("radwan_tasbih_count",0))||0, target=Number(read("radwan_tasbih_target",33))||33;
const preset=$("tasbihPreset"), custom=$("tasbihCustom");
function name(){return preset.value==="custom"?(custom.value.trim()||"ذكر مخصص"):preset.value}
function drawTasbih(){set($("tasbihLabel"),name());set($("tasbihCount"),count);set($("tasbihTargetText"),target);$("tasbihTarget").value=target;set($("tasbihMessage"),count>=target?"اكتمل الهدف المحدد.":"باقي "+Math.max(0,target-count)+" للوصول إلى الهدف.");}
if(preset){
preset.addEventListener("change",()=>{custom.hidden=preset.value!=="custom";drawTasbih()});
custom.addEventListener("input",drawTasbih);
$("tasbihTap").addEventListener("click",()=>{count++;write("radwan_tasbih_count",count);drawTasbih()});
$("tasbihReset").addEventListener("click",()=>{count=0;write("radwan_tasbih_count",count);drawTasbih()});
$("tasbihUndo").addEventListener("click",()=>{count=Math.max(0,count-1);write("radwan_tasbih_count",count);drawTasbih()});
$("tasbihTarget").addEventListener("change",()=>{target=Math.min(10000,Math.max(1,Number($("tasbihTarget").value)||33));write("radwan_tasbih_target",target);drawTasbih()});
drawTasbih();
}

const adhkar={
morning:[
["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ. ",1,"صحيح مسلم، كتاب الذكر والدعاء"],
["اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",1,"سنن أبي داود والترمذي"],
["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",3,"سنن أبي داود والترمذي"],
["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",100,"صحيح مسلم"]
],
evening:[
["أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَابَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",1,"صحيح مسلم، كتاب الذكر والدعاء"],
["اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",1,"سنن أبي داود والترمذي"],
["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",3,"سنن أبي داود والترمذي"],
["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",100,"صحيح مسلم"]
],
sleep:[
["بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",1,"صحيح البخاري"],
["قراءة آية الكرسي كاملة من المصحف.",1,"صحيح البخاري، فضل آية الكرسي قبل النوم"],
["قراءة سورة الإخلاص وسورتي الفلق والناس، ثم النفث في الكفين ومسح ما تيسر من الجسد.",3,"صحيح البخاري"]
],
afterPrayer:[
["سُبْحَانَ اللَّهِ.",33,"صحيح مسلم، الذكر دبر الصلاة"],
["الْحَمْدُ لِلَّهِ.",33,"صحيح مسلم، الذكر دبر الصلاة"],
["اللَّهُ أَكْبَرُ.",33,"صحيح مسلم، الذكر دبر الصلاة"],
["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",1,"صحيح مسلم"]
]};
const adhkarCounts=read("radwan_adhkar_counts",{});let category="morning";
function drawAdhkar(){
const list=$("adhkarList");if(!list)return;list.replaceChildren();
adhkar[category].forEach((item,i)=>{
const key=today()+"_"+category+"_"+i, n=Number(adhkarCounts[key]||0);
const card=document.createElement("article");card.className="feature-item";
const p=document.createElement("p");p.textContent=item[0];
const meta=document.createElement("small");meta.textContent="العدد: "+n+" / "+item[1]+" · المصدر: "+item[2];
const btn=document.createElement("button");btn.type="button";btn.className=n>=item[1]?"secondary":"";
btn.textContent=n>=item[1]?"اكتمل الذكر":"تسجيل مرة";btn.disabled=n>=item[1];
btn.addEventListener("click",()=>{adhkarCounts[key]=Math.min(item[1],n+1);write("radwan_adhkar_counts",adhkarCounts);drawAdhkar()});
card.append(p,meta,btn);list.append(card);
});
}
if($("adhkarCategory")){
$("adhkarCategory").addEventListener("change",e=>{category=e.target.value;drawAdhkar()});
$("adhkarReset").addEventListener("click",()=>{adhkar[category].forEach((_,i)=>delete adhkarCounts[today()+"_"+category+"_"+i]);write("radwan_adhkar_counts",adhkarCounts);drawAdhkar()});
drawAdhkar();
}

let savedPages=read("radwan_saved_pages",[]), savedAyahs=read("radwan_saved_ayahs",[]);
savedPages=savedPages.map(item=>{
if(typeof item==="number"){
let surah=1;
if(typeof surahStartPages!=="undefined")for(let i=0;i<surahStartPages.length;i++){if(surahStartPages[i]<=item)surah=i+1;else break}
return {page:item,surah};
}
return {page:Number(item.page)||1,surah:Number(item.surah)||1};
});
write("radwan_saved_pages",savedPages);
function drawLibrary(){
const pages=$("savedPages"),ayahs=$("savedAyahs");if(!pages||!ayahs)return;pages.replaceChildren();ayahs.replaceChildren();
savedPages.forEach((entry,index)=>{
const row=document.createElement("div");row.className="feature-item";
const title=document.createElement("strong");
title.textContent=(typeof allSurahs!=="undefined"&&allSurahs[entry.surah-1])?allSurahs[entry.surah-1].name:"موضع القراءة";
const open=document.createElement("button");open.type="button";open.textContent="فتح السورة";
open.addEventListener("click",()=>{if(typeof openMushaf==="function"){openPage("quran");openMushaf(entry.surah)}else if(typeof goToPage==="function")goToPage(entry.page)});
const remove=document.createElement("button");remove.type="button";remove.className="secondary";remove.textContent="إزالة";
remove.addEventListener("click",()=>{savedPages.splice(index,1);write("radwan_saved_pages",savedPages);drawLibrary()});
row.append(title,open,remove);pages.append(row);
});
savedAyahs.forEach((item,i)=>{
const row=document.createElement("div");row.className="feature-item";
const title=document.createElement("strong");title.textContent=item.ref;
const verse=document.createElement("p");verse.textContent=item.text;
const remove=document.createElement("button");remove.type="button";remove.className="secondary";remove.textContent="إزالة من المفضلة";
remove.addEventListener("click",()=>{savedAyahs.splice(i,1);write("radwan_saved_ayahs",savedAyahs);drawLibrary()});
row.append(title,verse,remove);ayahs.append(row);
});
$("libraryEmpty").hidden=savedPages.length+savedAyahs.length>0;
}
function saveAyah(ref,text){if(!savedAyahs.some(x=>x.ref===ref))savedAyahs.push({ref,text});write("radwan_saved_ayahs",savedAyahs);drawLibrary()}
if($("saveCurrentPage"))$("saveCurrentPage").addEventListener("click",()=>{
const page=Number(read("radwan_mushaf_page",1))||1;
const surah=Number(localStorage.getItem("radwan_mushaf_surah"))||1;
if(!savedPages.some(item=>item.surah===surah))savedPages.push({page,surah});
savedPages.sort((a,b)=>a.surah-b.surah);write("radwan_saved_pages",savedPages);drawLibrary();$("saveCurrentPage").textContent="تم حفظ السورة";
});
drawLibrary();

if($("tafsirSurah")&&typeof surahNames!=="undefined")$("tafsirSurah").innerHTML=surahNames.map((n,i)=>"<option value='"+(i+1)+"'>"+(i+1)+". "+n+"</option>").join("");
let selectedAyah=null;
async function loadTafsir(){
const surah=Number($("tafsirSurah").value), ayah=Number($("tafsirAyah").value);
if(!surah||!ayah||ayah<1){set($("tafsirText"),"أدخل رقم آية صحيحاً.");return}
set($("tafsirReference"),"جاري التحميل...");set($("tafsirVerse"),"");set($("tafsirText"),"يتم جلب الآية والتفسير...");$("tafsirSave").hidden=true;
try{
const urls=["https://api.alquran.cloud/v1/ayah/"+surah+":"+ayah+"/quran-uthmani","https://api.alquran.cloud/v1/ayah/"+surah+":"+ayah+"/ar.muyassar"];
const responses=await Promise.all(urls.map(url=>fetch(url)));
if(!responses[0].ok||!responses[1].ok)throw new Error("network");
const bodies=await Promise.all(responses.map(r=>r.json()));
if(bodies[0].code!==200||bodies[1].code!==200)throw new Error("missing");
const verse=bodies[0].data, tafsir=bodies[1].data;
selectedAyah={ref:verse.surah.name+" · آية "+verse.numberInSurah,text:verse.text};
set($("tafsirReference"),selectedAyah.ref);set($("tafsirVerse"),verse.text);set($("tafsirText"),tafsir.text);$("tafsirSave").hidden=false;
}catch(e){set($("tafsirReference"),"تعذر التحميل");set($("tafsirText"),"لم نتمكن من جلب التفسير حالياً. تحقق من الاتصال وحاول مجدداً.")}
}
if($("tafsirLoad")){
$("tafsirLoad").addEventListener("click",loadTafsir);
$("tafsirSave").addEventListener("click",()=>{if(selectedAyah){saveAyah(selectedAyah.ref,selectedAyah.text);$("tafsirSave").textContent="تم الحفظ في مكتبتي"}});
}

let goal=Number(read("radwan_wird_goal",2))||2, state=read("radwan_wird_state",{date:today(),count:0});
if(state.date!==today())state={date:today(),count:0};
function drawWird(){
if(!$("wirdGoal"))return;$("wirdGoal").value=goal;const n=Number(state.count)||0;
set($("wirdProgressText"),n+" / "+goal+" صفحة");$("wirdProgressBar").style.width=Math.min(100,n/goal*100)+"%";
set($("wirdMessage"),n>=goal?"أتممت هدفك اليوم. تقبّل الله منك.":"باقي "+(goal-n)+" صفحة لإكمال هدفك.");
}
if($("wirdGoal")){
$("wirdSaveGoal").addEventListener("click",()=>{goal=Math.min(100,Math.max(1,Number($("wirdGoal").value)||2));write("radwan_wird_goal",goal);drawWird()});
$("wirdAdd").addEventListener("click",()=>{state.count=Math.min(604,(Number(state.count)||0)+1);write("radwan_wird_state",state);drawWird()});
$("wirdUndo").addEventListener("click",()=>{state.count=Math.max(0,(Number(state.count)||0)-1);write("radwan_wird_state",state);drawWird()});
drawWird();
}
})();