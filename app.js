const playground = document.querySelector(".playground");
const end_status = document.querySelector(".status");
let arr1 = [];
let arr2 = [];
let choices = [];
let finished = [];

const images = [
  "assets/mangoImg.jpeg",
  "assets/mangoImg.jpeg",
  "assets/birdImg.jpg",
  "assets/birdImg.jpg",
  "assets/fishImg.jpg",
  "assets/fishImg.jpg",
  "assets/flowerImg.jpg",
  "assets/flowerImg.jpg",
  "assets/moonImg.avif",
  "assets/moonImg.avif",
  "assets/orangeImg.jpg",
  "assets/orangeImg.jpg",
  "assets/starImg.jpg",
  "assets/starImg.jpg",
  "assets/tomatoImg.jpg",
  "assets/tomatoImg.jpg",
];



function generateImage(source) {
  const card = document.createElement("div");
  card.classList.add("card");
  const image = document.createElement("img");
  image.classList.add('none');
  image.src = source;
  card.append(image);

  return card;
}

function gameSet() {
  let limit = 16;
  arr1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  arr2 = [];

  for (let i = 0; i < 16; i++) {
    let random = Math.floor(Math.random() * limit);
    arr2.push(arr1[random]);
    arr1.splice(random, 1);
    limit--;
  }

  for(let i=0; i<16; i++){
    playground.append(generateImage(images[arr2[i]]));
  }
}

gameSet();


function moveOn(){
  choices[0].children[0].classList.add('none');
  choices[1].children[0].classList.add('none');
  choices = [];
}

function end(){
  let heading = document.createElement('h1');
  heading.textContent = 'Congrats, You have the Won';

  let btn = document.createElement('button');
  btn.textContent = 'Restart';
  btn.style.backgroundColor = 'red';

  btn.addEventListener('click', ()=>{
    location.reload();
  })

  end_status.append(heading, btn);
}




function checking(){
  if(choices[0].children[0].src == choices[1].children[0].src){
    finished.push(choices[0]);
    finished.push(choices[1]);
    choices = [];
  }else{
    setTimeout(moveOn , 500);
  }

  if(finished.length == 16){
  end();
}
}

playground.addEventListener('click', (event)=>{
  
  const currCard = event.target.closest('.card');

  if(!(choices.includes(currCard))&&(!(finished.includes(currCard)))){
  currCard.children[0].classList.remove('none');
  choices.push(currCard);
  }
  event.stopPropagation();
  
  if(choices.length == 2){
    checking();
  }
})





