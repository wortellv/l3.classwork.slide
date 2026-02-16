const nextBtn = document.querySelector(".arrow.right-arrow");
const backBtn = document.querySelector(".arrow.left-arrow");

const slides= document.querySelectorAll('.slide');
const indicators= document.querySelectorAll('.nav-item');

let activeSlideIndex= 0;

function openSlide(index){
    const activeSlide =document.querySelector(".slide.active");
    activeSlide.classList.remove ('active');
    const newSlide = slides[index];
    newSlide.classList.add('active');
    updateBackground();
 }

 function selectIndicator(index){
    const activeNav =document.querySelector(".nav-item.active");
    activeNav.classList.remove ('active');
    const newNav = indicators[index];
    newNav.classList.add('active');
 }

 function updateBackground(){
    const activeSlide =document.querySelector(".slide.active");
    const bgImg=activeSlide.style.backgroundImage;
    document.body.style.backgroundImage=bgImg;


 }


nextBtn.onclick = ()=> {
    console.log ("next");
    activeSlideIndex++;

    if (activeSlideIndex >=5){
        activeSlideIndex=0;
    }
    openSlide(activeSlideIndex);
    selectIndicator(activeSlideIndex);
};

backBtn.onclick = ()=> {
    console.log ("back");
    activeSlideIndex --;

    if (activeSlideIndex <0){
        activeSlideIndex=slides.length -1;
    }
    openSlide(activeSlideIndex);
    selectIndicator(activeSlideIndex);
};

for(let i=0; 1<indicators.length; i++){
    const nav = indicators [i];
    nav.onclick=()=> {
        activeSlideIndex=i;
        openSlide(activeSlideIndex);
        selectIndicator(activeSlideIndex);
    }
}
updateBackground();
 // refactoring

 

