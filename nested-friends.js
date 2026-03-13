const myScore = 60;
const friendsScore = 80;

if (myScore >= 80){
  if(friendsScore >= 80){
    console.log("go for a lunch")
  }
  else if (friendsScore >= 60){
    console.log("better luck next time")
  }
  else if (friendsScore < 60 && friendsScore >= 40){
    console.log(" keep your friend's message unseen")
  }
  else {
   console.log("Block him")
  }
}

else { console.log("go to home and sleep and act sad")};