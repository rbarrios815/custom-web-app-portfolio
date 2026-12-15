// This runs only inside a gallery frame. No Apps Script connection or storage.
(()=>{
 const dates=Array.from({length:21},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)});
 document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('select#date').forEach(s=>s.replaceChildren(...dates.map(d=>new Option(d,d)))));
 const attendees=[{fullName:'Holly Snow',ageGroup:'11+',enteredBy:'Holly Snow',food:['Dessert'],row:2}];
 const entries=[{name:'Oliver Acorn',response:'Going',adults:2,kids:1,dish:'Stuffing',notes:''}];
 const meals=[{name:'Taylor Demo',date:dates[1],mealType:'Dinner',food:'Soup and salad',deliveryTime:'6:00 PM'}];
 const signups=[{name:'Morgan Sample',date:dates[1],type:'Dinner',item:'Vegetable lasagna',time:'18:00',note:''}];
 const api={
 getChristmasData:()=>({attendees,menu:['Mashed potatoes','Dessert','Salad','Drinks','Dinner rolls'],meta:{date:'December 24 (sample)',time:'6:00 PM',address:'123 Candy Cane Lane, North Pole (fictional)',questions:'Contact the host (demo)'}}),
 saveAttendee(p){const row=p.row||attendees.length+2;attendees[row-2]={...p,row};return api.getChristmasData()},
 apiAction(path,p){if(path==='/api/save')entries.push(p);return {entries}},
 getMealSignUps:()=>meals,
 submitMealSignUp(p){meals.push(p);return {success:true,message:'Sample added to this preview.'}},
 getPageData:()=>({today:dates[0],types:['Breakfast','Lunch','Dinner','Snacks','Gift Card','Baby Gift','Other'],signups}),
 submitSignup(p){signups.push(p);return {ok:true,alreadySaved:false}}
 };
 window.google={script:{get run(){
 let ok,fail;const runner={withSuccessHandler(f){ok=f;return runner},withFailureHandler(f){fail=f;return runner}};
 for(const k of Object.keys(api))runner[k]=(...args)=>Promise.resolve().then(()=>structuredClone(api[k](...args))).then(ok,fail);
 return runner
 }}};
})();
