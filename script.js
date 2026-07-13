function startSearch(){

document.body.innerHTML=`

<div style="display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
height:100vh;
font-family:Arial;">

<h1>❤️ Finding Your Perfect Match...</h1>

<h2 id="status">Searching nearby cafes...</h2>

<div class="progress">
<div class="bar" id="bar"></div>
</div>

</div>

`;

let width=0;

let messages=[
"Searching nearby cafes... ☕",
"Checking restaurants... 🍽",
"Looking for romantic places... ❤️",
"Reading reviews... ⭐",
"Finding your soulmate... 😂"
];

let i=0;

let interval=setInterval(function(){

width++;

document.getElementById("bar").style.width=width+"%";

if(width%20==0 && i<messages.length-1){

i++;

document.getElementById("status").innerHTML=messages[i];

}

if(width>=100){

clearInterval(interval);

setTimeout(showPrank,500);

}

},40);

}

function showPrank(){

document.body.innerHTML=`

<div style="
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
height:100vh;
background:black;
color:white;
font-family:Arial;
text-align:center;
">

<img src="prank.jpg"
style="
width:350px;
border-radius:15px;
box-shadow:0 0 30px red;
">

<h1 style="margin-top:20px;font-size:50px;">
😂 ooombikko ttto!!
</h1>

<h2 style="margin-top:20px;font-size:50px;">
</h2>

<h2>
Your wallet says...
</h2>

<h1 style="color:yellow;">
anangand veet kuthirrno onn poyente veshammam mareelyaa 💸😂 
</h1>
</h2 style="colour:yellow;">
umm developer aayi
</h2>

<p style="margin-top:15px;">
date andi onulla vtto 😎
</p>

<button onclick="location.reload()"
style="
margin-top:20px;
padding:15px 40px;
font-size:20px;
border:none;
border-radius:10px;
cursor:pointer;
background:#ff0066;
color:white;
">
Try Again
</button>

</div>

`;

}