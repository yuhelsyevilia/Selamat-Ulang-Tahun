const typingText = document.getElementById('typingText');

const text = `
Before you continue...
I need to ask something important.

Will you stay here for a moment
and watch this little surprise I made for you?
`;

let index = 0;

function typeEffect(){

  if(index < text.length){

    typingText.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeEffect,45);

  }

}

typeEffect();




// MUSIC
document.body.addEventListener('click',()=>{

  const music = document.getElementById('bgMusic');

  music.muted = false;

  music.play();

});




// BUTTONS
const noBtn = document.getElementById('noBtn');

const yesBtn = document.getElementById('yesBtn');

const dramaticText = document.getElementById('dramaticText');

const messages = [

  'Are you sure about that?',
  'That’s kinda rude...',
  'You didn’t even see the surprise yet 😔',
  'Don’t break my heart already.',
  'The YES button looks prettier honestly.',
  'Please press YES professionally.',
  'You’re making the website nervous.',
  'Okay wow... betrayal.',
  'Last chance before I cry.',
  'Be nice. Press YES ♡'

];

let count = 0;




// NO BUTTON MOVE
noBtn.addEventListener('mouseenter',()=>{

  const x = Math.random() * (window.innerWidth - 120);

  const y = Math.random() * (window.innerHeight - 80);

  noBtn.style.position = 'fixed';

  noBtn.style.left = `${x}px`;

  noBtn.style.top = `${y}px`;

  dramaticText.innerText = messages[count % messages.length];

  count++;

  yesBtn.style.transform = `scale(${1 + count * 0.1})`;

});




// YES BUTTON
yesBtn.addEventListener('click',()=>{

  document.getElementById('intro').style.display = 'none';

  document.getElementById('memorySection').classList.remove('hidden');



  setTimeout(()=>{

    document.getElementById('birthdayMessage').classList.remove('hidden');

  },5000);



  setTimeout(()=>{

    document.getElementById('finalSection').classList.remove('hidden');

  },12000);



  createHearts();

});




// HEARTS
function createHearts(){

  setInterval(()=>{

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '♡';

    heart.style.left = Math.random() * window.innerWidth + 'px';

    heart.style.fontSize = Math.random() * 30 + 15 + 'px';

    document.body.appendChild(heart);



    setTimeout(()=>{

      heart.remove();

    },8000);

  },300);

}