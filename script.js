const lessonData = {
  1: {
    khmer: {title:"ស្គាល់អក្សរ និងពាក្យ",goal:"ស្គាល់អក្សរខ្មែរ និងអានពាក្យសាមញ្ញ។",body:"អក្សរខ្មែរមានព្យញ្ជនៈ និងស្រៈ។ យើងអាចផ្សំអក្សរដើម្បីបង្កើតជាពាក្យ។",examples:["ក — ក — កា","ម — ម — មា","ពាក្យ៖ ម្តាយ, ឪពុក, សាលា"],questions:[["តើពាក្យ «ម្តាយ» ជាពាក្យខ្មែរឬទេ?",["បាទ/ចាស","ទេ"],0],["អក្សរដំបូងនៃពាក្យ «កូន» គឺអ្វី?",["ម","ក","ស"],1]]},
    english:{title:"Greetings (ការសួរសុខទុក្ខ)",goal:"រៀនពាក្យសួរសុខទុក្ខសាមញ្ញ។",body:"We use greetings when we meet people. Say “Hello” to greet someone and “Goodbye” when leaving.",examples:["Hello = សួស្តី","Good morning = អរុណសួស្តី","Goodbye = លាហើយ"],questions:[["What does “Hello” mean?",["សួស្តី","លាហើយ","អរគុណ"],0],["Which word means លាហើយ?",["Please","Goodbye","Book"],1]]},
    math:{title:"ស្គាល់លេខ និងការបូក",goal:"ស្គាល់លេខ និងបូកចំនួនតូចៗ។",body:"ការបូកគឺការយកចំនួនពីរឬច្រើនមកបញ្ចូលគ្នា។ ឧទាហរណ៍ ២ + ១ = ៣។",examples:["១ + ១ = ២","២ + ៣ = ៥","៤ + ១ = ៥"],questions:[["២ + ២ = ?",["៣","៤","៥"],1],["៥ - ២ = ?",["២","៣","៤"],1]]}
  },
  2: {
    khmer:{title:"ការតែងប្រយោគខ្លី",goal:"អាចរៀបពាក្យឲ្យក្លាយជាប្រយោគ។",body:"ប្រយោគគឺជាពាក្យដែលរៀបចំមានន័យពេញលេញ។ ប្រយោគមួយអាចប្រាប់អំពីមនុស្ស សកម្មភាព ឬវត្ថុ។",examples:["ខ្ញុំទៅសាលា។","ម្តាយចម្អិនបាយ។","កុមារអានសៀវភៅ។"],questions:[["ប្រយោគណាត្រឹមត្រូវ?",["ខ្ញុំទៅសាលា។","ទៅ ខ្ញុំ សាលា"],0],["ប្រយោគចាប់ផ្ដើមដោយអក្សរធំឬតូច?",["អក្សរធំ","អក្សរតូច"],0]},
    english:{title:"Numbers and Colours",goal:"ស្គាល់លេខ និងពណ៌ជាភាសាអង់គ្លេស។",body:"Learn number words and common colours. Practise saying and writing each word.",examples:["One = មួយ","Two = ពីរ","Red = ក្រហម","Blue = ខៀវ"],questions:[["What is “Two”?",["មួយ","ពីរ","បី"],1],["Which word means ក្រហម?",["Red","Green","Blue"],0]},
    math:{title:"បូក និងដក",goal:"អនុវត្តការបូក និងដកចំនួនពីរខ្ទង់សាមញ្ញ។",body:"ការដកគឺយកចំនួនមួយចេញពីចំនួនមួយទៀត។ គួរចាប់ផ្ដើមគណនាពីខ្ទង់រាយ។",examples:["១២ + ៥ = ១៧","១៨ - ៦ = ១២","២០ - ១០ = ១០"],questions:[["១៥ + ៤ = ?",["១៨","១៩","២០"],1],["១៧ - ៥ = ?",["១២","១៣","១៤"],0]}
  },
  3: {
    khmer:{title:"ការអានយល់ន័យ",goal:"អានអត្ថបទខ្លី និងឆ្លើយសំណួរ។",body:"ការអានយល់ន័យត្រូវអានអត្ថបទឲ្យចប់ ស្វែងរកតួអង្គ ទីកន្លែង និងសកម្មភាពសំខាន់ៗ។",examples:["សុភាទៅសាលារៀនរាល់ថ្ងៃ។ នាងខិតខំរៀន និងគោរពគ្រូ។","តួអង្គ៖ សុភា","សកម្មភាព៖ ទៅសាលារៀន និងរៀន"],questions:[["តើនរណាទៅសាលារៀន?",["សុភា","គ្រូ","ម្តាយ"],0],["សុភាគោរពនរណា?",["មិត្ត","គ្រូ","អ្នកលក់"],1]},
    english:{title:"Simple Sentences",goal:"អាន និងសរសេរប្រយោគខ្លីៗ។",body:"A simple sentence has a subject and a verb. Start with a capital letter and end with a full stop.",examples:["I am a student.","She reads a book.","He plays football."],questions:[["Choose a correct sentence.",["I student am.","I am a student.","Am student I."],1],["What punctuation ends this sentence?",["Full stop (.)","Comma (,)","Question mark (?)"],0]},
    math:{title:"ការគុណ និងចែក",goal:"យល់ពីការគុណជាការបូកដដែលៗ និងការចែកជាក្រុមស្មើៗគ្នា។",body:"ការគុណអាចជួយបូកចំនួនដដែលៗ។ ការចែកគឺបែងចែកចំនួនជាក្រុមស្មើៗគ្នា។",examples:["៣ × ២ = ៦","៤ × ៣ = ១២","១២ ÷ ៣ = ៤"],questions:[["៤ × ៣ = ?",["៧","១២","១៦"],1],["១៥ ÷ ៣ = ?",["៣","៤","៥"],2]}
  },
  4: {
    khmer:{title:"នាម និងកិរិយាសព្ទ",goal:"សម្គាល់នាម និងកិរិយាសព្ទក្នុងប្រយោគ។",body:"នាមជាពាក្យសម្គាល់មនុស្ស សត្វ វត្ថុ ឬទីកន្លែង។ កិរិយាសព្ទជាពាក្យបង្ហាញសកម្មភាព។",examples:["នាម៖ សិស្ស, សាលា, សៀវភៅ","កិរិយាសព្ទ៖ អាន, សរសេរ, រត់","ឧទាហរណ៍៖ សិស្សអានសៀវភៅ។"],questions:[["ពាក្យ «សៀវភៅ» ជាអ្វី?",["នាម","កិរិយាសព្ទ"],0],["ពាក្យ «រត់» ជាអ្វី?",["នាម","កិរិយាសព្ទ"],1]},
    english:{title:"Present Simple",goal:"ប្រើ Present Simple សម្រាប់ទម្លាប់ និងការពិត។",body:"Use the present simple for habits and facts. With he, she, or it, the verb often takes -s or -es.",examples:["I go to school.","She reads every day.","They play football."],questions:[["Choose the correct sentence.",["She read every day.","She reads every day.","She reading every day."],1],["Which subject uses “goes”?",["He","They","We"],0]},
    math:{title:"ប្រភាគ",goal:"យល់ពីប្រភាគជាផ្នែកមួយនៃចំនួនទាំងមូល។",body:"ប្រភាគមានភាគយកនៅខាងលើ និងភាគបែងនៅខាងក្រោម។ ភាគបែងបង្ហាញចំនួនផ្នែកស្មើៗគ្នាសរុប។",examples:["១/២ = មួយចំណែកក្នុងពីរចំណែក","២/៤ ស្មើ ១/២","៣/៤ មានបួនជាភាគបែង"],questions:[["ក្នុង ៣/៥ ភាគបែងគឺប៉ុន្មាន?",["៣","៥","៨"],1],["១/២ ស្មើនឹង?",["២/៤","១/៣","៣/៤"],0]}
  },
  5: {
    khmer:{title:"ការសរសេរអត្ថបទខ្លី",goal:"រៀបចំគំនិត និងសរសេរអត្ថបទមានដើម កណ្ដាល ចប់។",body:"អត្ថបទល្អមានប្រធានបទច្បាស់លាស់។ ផ្នែកដើមណែនាំប្រធានបទ ផ្នែកកណ្ដាលពន្យល់គំនិត និងផ្នែកចប់សរុបខ្លឹមសារ។",examples:["ប្រធានបទ៖ សាលារៀនរបស់ខ្ញុំ","ដើម៖ ណែនាំពីសាលារៀន","កណ្ដាល៖ រៀបរាប់គ្រូ មិត្ត និងបរិស្ថាន","ចប់៖ បង្ហាញការស្រឡាញ់សាលា"],questions:[["អត្ថបទខ្លីគួរមានអ្វីខ្លះ?",["ដើម កណ្ដាល ចប់","តែចំណងជើង","តែរូបភាព"],0],["ផ្នែកកណ្ដាលមានតួនាទីអ្វី?",["ពន្យល់គំនិត","ដាក់ឈ្មោះ","បញ្ចប់តែប៉ុណ្ណោះ"],0]},
    english:{title:"Past Simple",goal:"ស្គាល់ការប្រើអតីតកាលសាមញ្ញ។",body:"Use the past simple for completed actions in the past. Regular verbs often end in -ed. Some verbs are irregular.",examples:["I played football yesterday.","She visited her grandmother.","We went to school."],questions:[["Past form of “play” is…",["plays","played","playing"],1],["Choose the past form of “go”.",["goed","went","goes"],1]},
    math:{title:"ទសភាគ និងភាគរយ",goal:"អានទសភាគ និងយល់ពីភាគរយ។",body:"ទសភាគប្រើសញ្ញាចុចដើម្បីបំបែកចំនួនគត់ និងផ្នែកទសភាគ។ ភាគរយមានន័យថាក្នុងមួយរយ។",examples:["០.៥ = ពាក់កណ្ដាល","០.២៥ = មួយភាគបួន","២៥% = ២៥ ក្នុង ១០០"],questions:[["០.៥ ស្មើនឹងប្រភាគណា?",["១/២","១/៤","៣/៤"],0],["១០% មានន័យថាប៉ុន្មានក្នុង ១០០?",["៥","១០","២០"],1]}
  },
  6: {
    khmer:{title:"ការសង្ខេបអត្ថបទ",goal:"ចាប់យកគំនិតសំខាន់ និងសរសេរសង្ខេបដោយពាក្យខ្លួនឯង។",body:"ការសង្ខេបគឺការជ្រើសរើសចំណុចសំខាន់ៗ ដោយមិនចម្លងព័ត៌មានលម្អិតទាំងអស់។ ត្រូវរក្សាអត្ថន័យដើម។",examples:["អានអត្ថបទទាំងមូល","គូសបញ្ជាក់គំនិតសំខាន់","សរសេរឡើងវិញឲ្យខ្លី និងច្បាស់"],questions:[["ការសង្ខេបគួរធ្វើដូចម្តេច?",["យកតែគំនិតសំខាន់","ចម្លងទាំងអស់","បន្ថែមរឿងមិនពិត"],0],["តើត្រូវរក្សាអ្វី?",["អត្ថន័យដើម","តែចំនួនពាក្យ","តែចំណងជើង"],0]},
    english:{title:"Future with “will”",goal:"ប្រើ will សម្រាប់ការនិយាយអំពីអនាគត។",body:"Use will + base verb to talk about future actions or decisions.",examples:["I will study tomorrow.","She will help her mother.","They will visit the library."],questions:[["Choose the correct form.",["will studies","will study","will studied"],1],["Which word signals future?",["yesterday","will","last week"],1]},
    math:{title:"សមាមាត្រ និងធរណីមាត្រមូលដ្ឋាន",goal:"ស្គាល់សមាមាត្រ និងរូបរាងធរណីមាត្រមូលដ្ឋាន។",body:"សមាមាត្រប្រៀបធៀបចំនួនពីរ។ រូបរាងធរណីមាត្រមានលក្ខណៈខុសៗគ្នាដូចជា ចំនួនជ្រុង និងមុំ។",examples:["សមាមាត្រ ២:៣","ការ៉េមានជ្រុង ៤ ស្មើគ្នា","ចតុកោណកែងមានមុំ ៤ ជាមុំកែង"],questions:[["ការ៉េមានជ្រុងប៉ុន្មាន?",["៣","៤","៥"],1],["សមាមាត្រ ២:៣ ប្រៀបធៀបចំនួនប៉ុន្មាន?",["ពីរ","បី","ពីរ និងបី"],2]}
  }
};

const quizBank = {
 khmer: [
  {q:"តើប្រយោគជាអ្វី?",o:["ពាក្យរៀបចំមានន័យពេញលេញ","អក្សរមួយតួ","លេខមួយ"],a:0,why:"ប្រយោគជាពាក្យដែលរៀបចំមានន័យពេញលេញ។"},
  {q:"ពាក្យ «សាលា» សម្គាល់អ្វី?",o:["ទីកន្លែង","សកម្មភាព","ពណ៌"],a:0,why:"សាលាជានាមសម្គាល់ទីកន្លែង។"},
  {q:"តើអ្វីជាកិរិយាសព្ទ?",o:["សៀវភៅ","អាន","សិស្ស"],a:1,why:"អានជាពាក្យបង្ហាញសកម្មភាព។"},
  {q:"អត្ថបទខ្លីមានរចនាសម្ព័ន្ធទូទៅដូចម្តេច?",o:["ដើម កណ្ដាល ចប់","ចប់ ដើម","តែចំណងជើង"],a:0,why:"អត្ថបទមានដើម កណ្ដាល និងចប់។"},
  {q:"ការសង្ខេបត្រូវជ្រើសរើសអ្វី?",o:["គំនិតសំខាន់","ព័ត៌មានមិនពាក់ព័ន្ធ","ពាក្យចៃដន្យ"],a:0,why:"ការសង្ខេបយកតែគំនិតសំខាន់ៗ។"}
 ],
 english: [
  {q:"What does “Good morning” mean?",o:["អរុណសួស្តី","លាហើយ","រាត្រីសួស្តី"],a:0,why:"Good morning means អរុណសួស្តី។"},
  {q:"Choose the correct sentence.",o:["She go to school.","She goes to school.","She going school."],a:1,why:"With she, the present simple verb usually takes -s or -es."},
  {q:"What is the past form of “play”?",o:["played","plays","playing"],a:0,why:"The regular past form is played."},
  {q:"Choose the correct future form.",o:["will study","will studied","will studies"],a:0,why:"Use will + base verb."},
  {q:"What does “book” mean?",o:["ប៊ិច","សៀវភៅ","តុ"],a:1,why:"Book means សៀវភៅ។"}
 ],
 math: [
  {q:"៨ + ៧ = ?",o:["១៤","១៥","១៦"],a:1,why:"៨ + ៧ = ១៥។"},
  {q:"២០ - ៩ = ?",o:["១១","១២","១៣"],a:0,why:"២០ - ៩ = ១១។"},
  {q:"៦ × ៤ = ?",o:["២០","២៤","២៨"],a:1,why:"៦ × ៤ = ២៤។"},
  {q:"៣៦ ÷ ៦ = ?",o:["៥","៦","៧"],a:1,why:"៣៦ ÷ ៦ = ៦។"},
  {q:"២៥% ស្មើនឹងទសភាគណា?",o:["០.២៥","២.៥","០.០២៥"],a:0,why:"២៥% = ២៥/១០០ = ០.២៥។"}
 ]
};

let currentSubject = "khmer";
let quizItems = [];
let quizIndex = 0;
let quizScore = 0;
let selectedOption = null;
let answered = false;
let currentMathAnswer = 0;
let currentMathQuestionCounted = false;
let stats = JSON.parse(localStorage.getItem("rkKidsStats") || '{"best":0,"quizzes":0,"math":0}');

const $ = id => document.getElementById(id);
const grade = () => Number($("gradeSelect").value);
const toKhmerNumber = n => String(n).replace(/\d/g,d=>"០១២៣៤៥៦៧៨៩"[Number(d)]);
function saveStats(){localStorage.setItem("rkKidsStats",JSON.stringify(stats));renderStats();}
function renderStats(){$("bestScore").textContent=toKhmerNumber(stats.best);$("completedQuizzes").textContent=toKhmerNumber(stats.quizzes);$("answeredMath").textContent=toKhmerNumber(stats.math);}
function showLesson(subject=currentSubject){
 currentSubject=subject;
 document.querySelectorAll(".subject-tab").forEach(b=>b.classList.toggle("active",b.dataset.subject===subject));
 const data=lessonData[grade()][subject];
 const names={khmer:"ភាសាខ្មែរ",english:"ភាសាអង់គ្លេស",math:"គណិតវិទ្យា"};
 const examples=data.examples.map(x=>`<li>${x}</li>`).join("");
 const qs=data.questions.map((q,i)=>`<div class="inline-question"><p>សំណួរទី ${toKhmerNumber(i+1)}៖ ${q[0]}</p><select id="lessonAnswer${i}"><option value="">-- ជ្រើសរើសចម្លើយ --</option>${q[1].map((v,j)=>`<option value="${j}">${v}</option>`).join("")}</select><button class="btn answer-check" onclick="checkLessonAnswer(${i})">ពិនិត្យចម្លើយ</button><span class="feedback" id="lessonFeedback${i}"></span></div>`).join("");
 $("lessonCard").innerHTML=`<div class="lesson-meta"><span class="pill">ថ្នាក់ទី${toKhmerNumber(grade())}</span><span class="pill">${names[subject]}</span><span class="pill">មេរៀនគំរូ</span></div><h3>${data.title}</h3><h4>គោលបំណង</h4><p>${data.goal}</p><h4>ខ្លឹមសារមេរៀន</h4><p>${data.body}</p><h4>ឧទាហរណ៍</h4><ul>${examples}</ul><div class="lesson-questions"><h4>សំណួរពិនិត្យការយល់ដឹង</h4>${qs}</div>`;
 if(subject==="math") newMath();
 loadQuiz();
}
window.checkLessonAnswer=(i)=>{const d=lessonData[grade()][currentSubject].questions[i];const v=$(`lessonAnswer${i}`).value;const el=$(`lessonFeedback${i}`);if(v===""){el.textContent=" សូមជ្រើសរើសចម្លើយសិន។";el.className="feedback bad";return;}const ok=Number(v)===d[2];el.textContent=ok?" ✓ ត្រឹមត្រូវ!":" ✗ មិនទាន់ត្រឹមត្រូវទេ។ សាកល្បងម្ដងទៀត។";el.className="feedback "+(ok?"good":"bad");};
function makeMathQuestion(){
 const g=grade();let a,b,op;
 if(g===1){a=rand(1,10);b=rand(1,9);op=Math.random()<.7?"+":"-";}
 else if(g===2){a=rand(10,40);b=rand(1,20);op=Math.random()<.6?"+":"-";}
 else if(g===3){a=rand(2,9);b=rand(2,9);op="×";}
 else if(g===4){a=rand(2,12);b=rand(2,12);op=Math.random()<.7?"×":"÷";if(op==="÷"){a=a*b;}}
 else if(g===5){a=rand(1,20)*5;b=rand(1,10)*5;op=Math.random()<.5?"+":"-";}
 else {a=rand(2,12);b=rand(2,12);op=Math.random()<.5?"×":"+";}
 if(op==="-"&&b>a)[a,b]=[b,a];
 currentMathAnswer=op==="+"?a+b:op==="-"?a-b:op==="×"?a*b:a/b;
 $("mathQuestion").textContent=`${toKhmerNumber(a)} ${op} ${toKhmerNumber(b)} = ?`;
 $("mathAnswer").value="";$("mathFeedback").textContent="";$("mathFeedback").className="feedback";currentMathQuestionCounted=false;
 const level=["លេខ និងបូកដកសាមញ្ញ","បូក និងដក","គុណ និងចែក","គុណ ចែក និងប្រភាគ (ហាត់គណនា)","គណនាចំនួន និងទសភាគ","គុណ បូក និងចំនួនកម្រិតខ្ពស់"][g-1];
 $("mathLevel").textContent=`ថ្នាក់ទី${toKhmerNumber(g)}៖ ${level}`;
}
function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min;}
function checkMath(){
 const raw=$("mathAnswer").value;if(raw.trim()===""){setFeedback("mathFeedback","សូមបញ្ចូលចម្លើយសិន។",false);return;}
 const val=Number(raw);if(!Number.isFinite(val)){setFeedback("mathFeedback","សូមបញ្ចូលលេខត្រឹមត្រូវ។",false);return;}
 if(!currentMathQuestionCounted){stats.math++;currentMathQuestionCounted=true;saveStats();}
 if(Math.abs(val-currentMathAnswer)<0.00001)setFeedback("mathFeedback","ត្រឹមត្រូវ! ពូកែណាស់ 🎉",true);
 else setFeedback("mathFeedback","មិនទាន់ត្រឹមត្រូវទេ។ សូមគិតម្ដងទៀត។",false);
}
function setFeedback(id,msg,good){$(id).textContent=msg;$(id).className="feedback "+(good?"good":"bad");}
const writingPrompts={
 copy:"ចម្លងប្រយោគនេះ៖ «ការខិតខំរៀនសូត្រ នាំឲ្យយើងមានចំណេះដឹង»។",
 sentence:"តែងប្រយោគចំនួន ៣ ដោយប្រើពាក្យ៖ សាលារៀន មិត្តភក្តិ និងសៀវភៅ។",
 paragraph:"សរសេរអត្ថបទខ្លី ៥–៧ ប្រយោគ ក្រោមប្រធានបទ «គ្រួសាររបស់ខ្ញុំ»។",
 english:"Write five simple sentences about yourself. Example: My name is ____. I am a student."
};
function showWriting(){$("writingPrompt").textContent=writingPrompts[$("writingType").value];$("writingAnswer").value="";$("writingFeedback").textContent="";}
function checkWriting(){const t=$("writingAnswer").value.trim();if(t.length<10){setFeedback("writingFeedback","សូមសរសេរបន្ថែមយ៉ាងហោចណាស់ ១០ តួអក្សរ។",false);}else{setFeedback("writingFeedback","បានបំពេញសំណេរហើយ! សូមឲ្យគ្រូ ឬអាណាព្យាបាលជួយពិនិត្យ។",true);}}
function loadQuiz(){
 quizItems=[...quizBank[currentSubject]];
 if(grade()===1) quizItems=quizItems.slice(0,5);
 quizIndex=0;quizScore=0;selectedOption=null;answered=false;
 $("quizResult").hidden=true;$("nextQuizBtn").disabled=true;renderQuiz();
}
function renderQuiz(){
 const q=quizItems[quizIndex];$("quizSubject").textContent={khmer:"ភាសាខ្មែរ",english:"ភាសាអង់គ្លេស",math:"គណិតវិទ្យា"}[currentSubject];
 $("quizCounter").textContent=`សំណួរ ${toKhmerNumber(quizIndex+1)} / ${toKhmerNumber(quizItems.length)}`;
 $("quizProgress").style.width=`${quizIndex/quizItems.length*100}%`;
 $("quizQuestion").textContent=q.q;$("quizFeedback").textContent="";$("quizFeedback").className="feedback";
 $("quizOptions").innerHTML=q.o.map((v,i)=>`<button class="quiz-option" data-index="${i}">${String.fromCharCode(65+i)}. ${v}</button>`).join("");
 document.querySelectorAll(".quiz-option").forEach(btn=>btn.addEventListener("click",()=>chooseQuiz(Number(btn.dataset.index))));
 $("nextQuizBtn").disabled=true;$("nextQuizBtn").textContent=quizIndex===quizItems.length-1?"មើលលទ្ធផល":"សំណួរបន្ទាប់ →";answered=false;
}
function chooseQuiz(i){
 if(answered)return;answered=true;selectedOption=i;const q=quizItems[quizIndex];const buttons=[...document.querySelectorAll(".quiz-option")];
 buttons.forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add("correct");if(j===i&&i!==q.a)b.classList.add("wrong");});
 if(i===q.a){quizScore++;setFeedback("quizFeedback","ត្រឹមត្រូវ! "+q.why,true);}else{setFeedback("quizFeedback","ចម្លើយមិនត្រឹមត្រូវទេ។ "+q.why,false);}
 $("nextQuizBtn").disabled=false;
}
function nextQuiz(){
 if(!answered)return;
 if(quizIndex<quizItems.length-1){quizIndex++;renderQuiz();}
 else{
  const percent=Math.round(quizScore/quizItems.length*100);
  stats.best=Math.max(stats.best,percent);stats.quizzes++;saveStats();
  $("quizProgress").style.width="100%";$("quizOptions").innerHTML="";$("quizQuestion").textContent="អ្នកបានបញ្ចប់ការប្រឡងហើយ!";
  $("quizFeedback").textContent="";$("nextQuizBtn").disabled=true;
  $("quizResult").hidden=false;$("quizResult").innerHTML=`លទ្ធផល៖ ${toKhmerNumber(quizScore)} / ${toKhmerNumber(quizItems.length)} ពិន្ទុ (${percent}%)<br>${percent>=80?"ល្អណាស់! បន្តខិតខំរៀនទៀត។":percent>=50?"ល្អហើយ! សូមអានមេរៀនម្ដងទៀត។":"កុំបាក់ទឹកចិត្ត។ សូមត្រឡប់ទៅរៀន និងសាកល្បងម្ដងទៀត។"}`;
 }
}
document.querySelectorAll(".subject-tab").forEach(b=>b.addEventListener("click",()=>showLesson(b.dataset.subject)));
$("gradeSelect").addEventListener("change",()=>showLesson(currentSubject));
$("checkMathBtn").addEventListener("click",checkMath);
$("newMathBtn").addEventListener("click",makeMathQuestion);
$("writingType").addEventListener("change",showWriting);
$("checkWritingBtn").addEventListener("click",checkWriting);
$("nextQuizBtn").addEventListener("click",nextQuiz);
$("restartQuizBtn").addEventListener("click",loadQuiz);
$("resetProgressBtn").addEventListener("click",()=>{if(confirm("តើអ្នកប្រាកដថាចង់លុបពិន្ទុទាំងអស់មែនទេ?")){stats={best:0,quizzes:0,math:0};saveStats();}});
showLesson("khmer");showWriting();renderStats();
