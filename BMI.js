const weight = 75 ;
const height = 185;
let heightInMeters = height / 100;
let bmi = weight / (heightInMeters ** 2)

if (bmi < 18.5){
  console.log("You are under weight")
}

else if(bmi >= 18.5 && bmi <= 24.5){
  console.log("You are normal")
}
else if(bmi >= 24.5 && bmi <= 29.5){
  console.log("You are overweight")
}
else{
  console.log("You're obses")
}

