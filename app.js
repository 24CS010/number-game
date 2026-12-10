     
    const submitButton = document.getElementById("submit");
    const mes = document.getElementById("lives");
    const live = document.getElementById('timer');
    var guessNumber = Math.round() * 100;
     var lives = 10;
     console.log(guessNumber);

      submitButton.addEventListener('click',function check() {
        let value=document.getElementById('input').value;

   if(guessNumber ==value){
    window.location.href="./win.html";


   } else if(lives ==0){
    window.location.href ="./loose.html";

   }else if(guessNumber > value){
    mes.innerHTML = "Your guess is too low";

   }else{
    mes.innerHTML = "Your guess is too high";
   } 
  
  lives--;
live.innerHTML=lives;
})