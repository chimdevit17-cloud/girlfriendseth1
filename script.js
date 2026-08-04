
let photos = [
"img/photos.png",
"img/photos.png",
"img/photos.png",
];

function createPhoto(){

let img = document.createElement("img");

let randomPhoto = photos[Math.floor(Math.random()*photos.length)];

img.src = randomPhoto;

img.style.left = Math.random()*100 + "vw";


document.body.appendChild(img);

}

function createLove(){

let text = document.createElement("div");

text.className="love";
text.innerHTML="I love you 💖 ";

text.style.left = Math.random()*100 + "vw";
text.style.animationDuration=(5+Math.random()*10)+"s";

document.body.appendChild(text);

}

setInterval(createPhoto,1500);
setInterval(createLove,400);

// Theme toggle: apply saved preference and wire button
(function(){
	const btn = document.getElementById('themeBtn');
	const storageKey = 'theme-dark';

	function applyTheme(isDark){
		if(isDark) document.body.classList.add('dark');
		else document.body.classList.remove('dark');
	}

	// Load saved preference
	try{
		const saved = localStorage.getItem(storageKey);
		applyTheme(saved === 'true');
	}catch(e){ /* ignore */ }

	if(btn){
		btn.addEventListener('click', ()=>{
			const isDark = document.body.classList.toggle('dark');
			try{ localStorage.setItem(storageKey, isDark); }catch(e){}
		});
	}
})();