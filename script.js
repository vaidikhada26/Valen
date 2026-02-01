let music=document.getElementById("bgMusic");

document.addEventListener("click",()=>{
music.play();
},{once:true});
let pages=document.querySelectorAll(".page");
let cards=document.querySelectorAll(".card");

let page=0;
let current=0;

let letters=[
"Dear Jaanu,<br><br>Happy Valentine’s Day ✨💖💋🎀<br><br>I may not always be good at expressing my feelings, but today I want you to know how special you are to me.<br><br>Your smile makes my ordinary days brighter. Talking to you brings peace to my heart. You’re not just my girlfriend — you’re also my best part of life.<br><br>I truly admire your simplicity, your kindness, and the way you understand me.<br><br>I promise to always respect you, support you, and do my best to keep you happy. Thank you for coming into my life — you mean more to me than words can explain.<br><br>Happy Valentine’s Day once again 💕✨🎀<br><br>You are my princess Manasvi!!<br><br>Yours,<br>Kuchupuchu!!!.......🥰",
  "Hn toh priye Manasvi 💕<br><br>Kaisa laga surprise? 😌✨ Abhi toh aage aur bhi hai…<br><br>Mujhe tumse bas itna kehna hai ki I LOVE YOU YRR ✨💖🎀<br>Mai tumse itna addict ho gya hu ki kya batau 🥺❤️<br><br>Mujhe life ka har ek moment tumhare sath spend karna hai.<br>Mai kasam se nahi reh sakta tumhare bina 😭<br><br>Tum bohot acchi ho…<br>Bohot hi zyada 💕<br><br>I LOVE YOU SO MUCHHHHHHHHHHHHHHHHHH MANUUUUU!!! 😭😭💖💖💖✨✨🎀",
  "प्रिय मनस्वी,<br><br>आशा करता हूं कि आपको यह सब चीज पसंद आ रही होगी। मेरे लिए तुम इतनी special हो कि मैं सच में तुम्हारे लिए चाँद तारे तोड़ ला सकता हूं।<br><br>तुम्हारी सुंदरता को व्यक्त करना मेरे बस की नहीं है। क्योंकि दुनिया की सारी शायरियां, अच्छी लाइंस, सारी कविता खत्म हो जाएगी पर तब भी तुम्हारी सुंदरता को, तुम्हारे अच्छे nature को perfectly define नहीं कर पाएगी।<br><br>मैंने अपनी कुछ feelings लाइनों के जरिए तुम्हें बताने की try करी है, आशा करूंगा कि वह तुम्हें पसंद आए।😊🎀<br><br>कि जब पहली बार तुझे देखा 🫠<br>कुछ खास सा लगा,<br>दिल के कोने में एक प्यार सा जगा।💕<br><br>तेरी मुस्कान ने जादू सा कर दिया,<br>कि हर ग़म को पल में खुशियों में बदल दिया ✨<br><br>तेरी बातों ने दिल को छू लिया 💝<br>कि हर लम्हा तुझे सोचना जरूरी सा हो गया 💗<br><br>अब हर सुबह सबसे पहले तेरी याद आती है 🫂🫂💓<br>कि तू मिल जाए मेरी रूह यही फरियाद करती है 💗🫂✨🎀<br><br>बहुत सारी चीज़ें हैं अपनी भावनाओं को बताने की, पर सब कम पड़ जाएगी मेरे लिए तुम्हारे प्यार को बताने में।<br><br>तुम सर्वप्रथम मेरे लिए,<br>और तुम ही अंतिम सार प्रिय ✨🎀<br><br>तुम तीनों लोक की राजेश्वरी,<br>मैं तुम्हारे द्वार का सेवक प्रिय 🛐🎀<br><br>तुम गंगा सी पवित्र कोई,<br>मैं मैला सा जल प्रिय 🫠🎀<br><br>तुम अद्भुत अविस्मरणीय सौंदर्य कोई,<br>मैं बस बीता काल प्रिय 😌🎀<br><br>मैं बस बीता काल प्रिय!!!!!!..... 😌✨🌷🎀<br><br>आपका अपना,<br>जोरू का गुलाम ! 😊✨�💕🎀",
  "Manasviiii, ✨<br><br>Mai tumhare sath hamesha hu problem mein, khushi mein, dukh mein… har waqt tumhare sath khada rahunga mai 🫂🎀<br><br>Hamesha tumhe support karunga. Your success will feel like my own happiness. In every crowd, my applause will be the loudest for you. Even if the whole world forgets to be proud of you, my heart is forever proud of you 💕🎀<br><br>So remember that ek insaan hamesha tumhare sath hai, kahi nahi jaa raha vo tumhe chhod kar 🫂🫂🫂<br><br>Aur hn, mai hamesha tumhare liye pray karta hu. Jabki mai atheist hu tab bhi😭 tumhare liye karta hu  aur abhi firse karunga, kyuki kuch din baad boards hain aur tumhara sapna hai 95+ score karna… toh mai apna premium use karke God, Allah, Bhagwan, Jesus, Waheguru, Mahavir Swami sabse pray karunga tumhare is sapne ke liye 🙏🏻🫂 aur tumhari success ke liye bhi (aur apn dono sath rahe uske liye bhi 😋)<br><br>ILYSMMMMMM MANASVI!!!!!!! 🫂🫂🌷🌷✨✨💕🎀💋<br><br>TUMHARA JAANU 😋💕🎀<br>VAIDIK!!!.",];

function nextPage(){
pages[0].classList.remove("show");
pages[1].classList.add("show");
balloons();
}

function balloons(){

let photos=["photo1.jpg","photo2.jpg","photo3.jpg","photo4.jpg"];

for(let i=0;i<photos.length;i++){

let box=document.createElement("div");

box.style.position="fixed";
box.style.left=(i*(100/photos.length))+"%";
box.style.bottom=(-100 - Math.random()*200)+"px";
box.style.textAlign="center";

let balloon=document.createElement("div");
balloon.innerHTML="🎈";
balloon.style.fontSize="60px";

let img=document.createElement("img");
img.src=photos[i];
img.style.width="190px";
img.style.borderRadius="10px";
img.style.marginTop="5px";

box.appendChild(balloon);
let line=document.createElement("div");
line.style.height="15px";
line.style.width="2px";
line.style.background="white";
line.style.margin="auto";
box.appendChild(line);
box.appendChild(img);

document.body.appendChild(box);

let y = -100 - Math.random()*200;
let x = 0;

setTimeout(()=>{

setInterval(()=>{
y += 3;
x += 0.05;

box.style.bottom = y + "px";
box.style.transform = "translateX(" + Math.sin(x)*20 + "px)";

},30);

}, Math.random()*2000);
}
}

let typing;

function openLetter(){
document.getElementById("letterBox").style.display="flex";

let box=document.getElementById("letterText");
let quote=document.getElementById("letterQuote");

// reset
box.classList.remove("hindiLetter");
quote.innerHTML="";

// Hindi only for Letter 3
if(current===2){
box.classList.add("hindiLetter");
}

// ONLY for Letter 1 (index 0)
if(current===0){
quote.innerHTML="Your presence will be sun in winter ✨🎀";
}

box.innerHTML=letters[current];
}

function closeLetter(){
document.getElementById("letterBox").style.display="none";
current++;

if(current >= cards.length){
current = cards.length - 1; // last index pe hi rahe
}
}
function goQuestions(){
pages[1].classList.remove("show");
pages[2].classList.add("show");
}

let answered=[false,false,false];

function yes(i,btn){
answered[i]=true;

// visual feedback
btn.style.background="#ff2c7d";
btn.style.color="white";
btn.innerHTML="✔ YES";

// check ALL yes
if(answered[0] && answered[1] && answered[2]){
pages.forEach(p=>p.classList.remove("show"));
document.getElementById("page4").classList.add("show");
blastBalloons();   // final animation
}
}
function goBack(n){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("show"));
pages[n].classList.add("show");
}
function blastBalloons(){

for(let i=0;i<50;i++){

let b=document.createElement("div");
b.innerHTML="🎈";
b.style.position="fixed";
b.style.left=Math.random()*100+"%";
b.style.bottom="-40px";
b.style.fontSize="60px";
document.body.appendChild(b);

let y=-40;
let x=Math.random()*100;
let speed=2+Math.random()*3;

let fly=setInterval(()=>{
y+=speed;
b.style.bottom=y+"px";

if(y>window.innerHeight*0.7){
clearInterval(fly);
firework(b.style.left,y);
b.remove();
}
},20);

}
}

function firework(x,y){

for(let i=0;i<100;i++){

let spark=document.createElement("div");
spark.innerHTML="✨";
spark.style.position="fixed";
spark.style.left=x;
spark.style.bottom=y+"px";
spark.style.fontSize="18px";
document.body.appendChild(spark);

let angle=Math.random()*360;
let dist=300+Math.random()*300;

spark.animate([
{transform:"translate(0,0)",opacity:1},
{transform:`translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px)`,opacity:0}
],{duration:700});

setTimeout(()=>spark.remove(),700);
}
}
function noPage(){
pages[2].classList.remove("show"); // questions hide
document.getElementById("noPage").classList.add("show");
}
function noPage(){
pages.forEach(p=>p.classList.remove("show"));
document.getElementById("noPage").classList.add("show");
}
music.volume=0.4;