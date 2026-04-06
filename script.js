
// const Audio1 = new Audio("c:\Users\Admin\Downloads\oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")



function ply (song){
    const  myAudio = newAudio(song)
    myAudio.play();
    setTimeout(() => {
        myAudio.pause()
    }, 1000);
}





function checkGrade() {
    let grade = document.getElementById("grade").value
   
    let show = document.getElementById("show")

    if (grade < 0 && grade > 100) {
        show.innerHTML =(" Your score is invalid")

    }
   
    else if (grade >= 0 && grade < 40) {
           show.innerHTML = "you score  an  E"
        
    }                           
    else if (grade >= 40 && grade < 45) {
        show.innerHTML = "You scored an E";
        ply("audio/oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")
    }
    else if (grade >= 45 && grade < 50) {
        show.innerHTML = "You scored a D";
         ply("audio/oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")
    }
    else if (grade >= 50 && grade < 60) {
        show.innerHTML = "You scored a C";
         ply("audio/oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")
    }
    else if (grade >= 60 && grade < 70) {
        show.innerHTML = "You scored a B";
         ply("audio\oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")
    }
    else if (grade >= 70 && grade <= 100) {
        show.innerHTML = "You scored an A";
        ply("audio\oqu-i-am-fine-alone-broken-heart-305262 (1).mp3")
    }
}


// function greetEveryone(){
    //  alert('hello everyone');
    //  console.log('say hi');
// }
//   greetEveryone();
















    const a = new Audio('click../audio/oqu-i-am-fine-alone-broken-heart-305262 (1).mp3');
