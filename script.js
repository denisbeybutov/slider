// переменные
const prevBtn = document.querySelector('#prev');
const nextBtn = document.querySelector('#next');
const carouselImg = document.querySelectorAll('[data-carousel-id]');
const markIds = document.querySelectorAll('[data-mark-id]');

const arrOfImages = [];

// функции
function initImages(arr) {
    carouselImg.forEach(img => {
        
        arr.push({
            id: img.dataset.carouselId,
            src: img.src,
            extreme: img.classList.contains('extreme'),
            medium: img.classList.contains('medium'),
            hidden: img.classList.contains('hidden'),
            transparent: img.classList.contains('transparent')
        });
    })
    
    return arr;

}

function moveSliderLeft() {
    let currentRightImgId = 0;
    for(let img of arrOfImages) {        
        if( img.extreme === true) {            
            currentRightImgId = img.id;                    
            break;
        }                
    }
    
    if(+currentRightImgId >= 3) {
        arrOfImages[+currentRightImgId+1].extreme = false;
        arrOfImages[+currentRightImgId+1].hidden = true;
        
        arrOfImages[+currentRightImgId].extreme = true;
        arrOfImages[+currentRightImgId].medium = false;
        
        arrOfImages[+currentRightImgId-1].medium = true;
        arrOfImages[+currentRightImgId-1].extreme = false;
        
        arrOfImages[+currentRightImgId-2].extreme = true;
        arrOfImages[+currentRightImgId-2].hidden = false;
    } else if(+currentRightImgId === 2){
        arrOfImages[+currentRightImgId+1].extreme = false;
        arrOfImages[+currentRightImgId+1].hidden = true;
        
        arrOfImages[+currentRightImgId].extreme = true;
        arrOfImages[+currentRightImgId].medium = false;
        
        arrOfImages[+currentRightImgId-1].medium = true;
        arrOfImages[+currentRightImgId-1].extreme = false;
        
        arrOfImages[+currentRightImgId-2].extreme = true;
        arrOfImages[+currentRightImgId-2].hidden = false;
        arrOfImages[+currentRightImgId-2].transparent = true;
    }
    

    showCarousel(currentRightImgId);
    showMark(+currentRightImgId-1);


}
function moveSliderRight() {
    let currentLeftImgId = 0;
    for(let img of arrOfImages) {        
        if( img.extreme === true) {            
            currentLeftImgId = img.id;                    
            break;
        }                
    }

    if(+currentLeftImgId <= carouselImg.length-4) {
        arrOfImages[+currentLeftImgId-1].extreme = false;
        arrOfImages[+currentLeftImgId-1].hidden = true;

        arrOfImages[+currentLeftImgId].extreme = true;
        arrOfImages[+currentLeftImgId].medium = false;

        arrOfImages[+currentLeftImgId+1].extreme = false;
        arrOfImages[+currentLeftImgId+1].medium = true;

        arrOfImages[+currentLeftImgId+2].hidden = false;
        arrOfImages[+currentLeftImgId+2].extreme = true;
    } else if (+currentLeftImgId === carouselImg.length-3) {
        arrOfImages[+currentLeftImgId-1].extreme = false;
        arrOfImages[+currentLeftImgId-1].hidden = true;

        arrOfImages[+currentLeftImgId].extreme = true;
        arrOfImages[+currentLeftImgId].medium = false;

        arrOfImages[+currentLeftImgId+1].extreme = false;
        arrOfImages[+currentLeftImgId+1].medium = true;

        arrOfImages[+currentLeftImgId+2].hidden = false;
        arrOfImages[+currentLeftImgId+2].extreme = true;
        arrOfImages[+currentLeftImgId+2].transparent = true;

    }
    
    

    showCarousel(currentLeftImgId);
    showMark(+currentLeftImgId+1);
}

function showCarousel(currentImgId) {
    
    

        carouselImg.forEach((img,index) => {
        
            if(arrOfImages[index].extreme === true) {
                img.classList.add('extreme')
            } else {
                img.classList.remove('extreme')
            }
            if(arrOfImages[index].medium === true) {
                img.classList.add('medium')
            } else {
                img.classList.remove('medium')
            }
            if(arrOfImages[index].hidden === true) {
                img.classList.add('hidden')
            } else {
                img.classList.remove('hidden')
            }
            if(arrOfImages[index].transparent === true) {
                img.classList.add('transparent')
            } else {
                img.classList.remove('transparent')
            }
            
            
        })

    }

function showMark(id){
    markIds.forEach(id => {
        id.src = "./icons/dot-white.svg";
    })

    if(id > 0 && id < 7) {

        markIds[id-1].src = "./icons/dot-blue.svg" 
    } else if(id === 0) {
        markIds[id].src = "./icons/dot-blue.svg"
    } else if(id === 7) {
        markIds[id-2].src = "./icons/dot-blue.svg"
    }
}
    

// программа

initImages(arrOfImages);

prevBtn.addEventListener('click', moveSliderLeft);
nextBtn.addEventListener('click', moveSliderRight);
