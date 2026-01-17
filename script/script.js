let Memoryimages = document.querySelectorAll(".imageContainer")
let imagesContainer = document.querySelectorAll(".card")
let specificCard;
let Moves = document.getElementById("Moves")
let timer = document.getElementById("timer")
let found = document.getElementById("found")
let ProgressNumber = document.getElementById("ProgressNumber")
let numberOfImages = Memoryimages.length;
let arrayOfChoices = [], arrayOfChecker = [], arrayOfPasses = [];
let countNumber = 0, counted = 0, progress = 0;
let checker = false, arrayPasses = true;
let time, date;
let shuffleArray = [0,1,2,3,4,5,6,7,8,9,10,11,0,1,2,3,4,5,6,7,8,9,10,11];
let indexOfFirstImage, indexOfSecondImage, firstChecked = false, secondChecked = false;


let interval = setInterval(function(){
                    date = new Date();
                    time = date.toLocaleString("en-US", { hour:"2-digit", minute:"2-digit", second:"2-digit" })
                    timer.innerText = time
                }, 1000)

function closeGamePage(){
    window.close()
    clearInterval(interval)
}

function BackPage(){
    window.location.assign("../index.html")
    clearInterval(interval)
}

function shuffle(arrayToShuffle){
    let arrayLength = arrayToShuffle.length, randomIndex;

    while (arrayLength != 0) {
        randomIndex = Math.floor(Math.random() * arrayLength);
        arrayLength--;
        [arrayToShuffle[arrayLength], arrayToShuffle[randomIndex]] = [arrayToShuffle[randomIndex], arrayToShuffle[arrayLength]];
    }
    arrayOfChoices = arrayToShuffle;
    return arrayToShuffle;
}

shuffle(shuffleArray)

function findIndex(ElemSrc){
    // console.log("i am here")
    // console.log(arrayPasses)
    if(checker == false && secondChecked == false){
        for(let i = 0; i < imagesContainer.length; i++){
            imagesContainer[i].classList.remove("active");
        }
        // console.log("i am also here")
        arrayPasses = true
        for(let i = 0; i < 24; i++){
            if((document.images[i] == ElemSrc) && (i !== indexOfFirstImage)){
                specificCard = ElemSrc.parentNode
                console.log(specificCard)
                console.log(specificCard.classList)
                // console.log("i am also here after getting the i: " + i)
                for(let j = 0; j < arrayOfPasses.length; j++){
                    if(arrayOfPasses[j] == i){
                        // console.log("Hello From inside")
                        arrayPasses = false;
                    }
                }
                // console.log("Hey")
                if(arrayPasses == true){
                    if(firstChecked == false && checker == false){
                        specificCard.classList.add("active");
                        firstChecked = true;
                        indexOfFirstImage = i;
                        setTimeout(function(){
                            ElemSrc.src = "../memory_Game/Images/" + arrayOfChoices[i] + ".png"
                        }, 500)
                        // console.log(indexOfFirstImage);
                    }
                    else{
                        if(firstChecked == true && secondChecked == false && checker == false){
                            specificCard.classList.add("active");
                            secondChecked = true;
                            indexOfSecondImage = i;
                            setTimeout(function(){
                                ElemSrc.src = "../memory_Game/Images/" + arrayOfChoices[i] + ".png"
                            }, 500)
                            // console.log(indexOfSecondImage);
                            countNumber += 1
                            gameStart();
                        }
                    }
                }
            }
        }
    }
}

function gameStart(){
    Moves.innerText = countNumber;
    if(arrayOfChoices[indexOfFirstImage] == arrayOfChoices[indexOfSecondImage]){
        arrayOfPasses.push(indexOfFirstImage)
        arrayOfPasses.push(indexOfSecondImage)
        counted += 1;
        found.innerText = counted;
        progress += ((1/12) * 100);
        ProgressNumber.innerText = progress.toFixed(2);
        document.body.style.setProperty("--progressWidth", progress + "%")
        arrayOfChecker.push(1)
        firstChecked = false
        secondChecked = false
        indexOfFirstImage = null
        indexOfSecondImage = null
    }
    else{
        setTimeout(function(){
            document.images[indexOfFirstImage].src = "../memory_Game/Moon-removebg-preview.png"
            document.images[indexOfSecondImage].src = "../memory_Game/Moon-removebg-preview.png"
            firstChecked = false
            secondChecked = false
            indexOfFirstImage = null
            indexOfSecondImage = null
        }, 1500)
    }
    if(arrayOfChecker.length >= 12){
        checker = true
        setTimeout(function(){
            alert("You have Successfully Passed the game with: " + countNumber + " Moves.")
        }, 0)
        return
    }
}

