function calculateBMI(){
    let weight=parseFloat(document.getElementById('weight').value)
    let height=parseFloat(document.getElementById('height').value)

   if(weight<=0 ||isNaN(weight)){
    document.getElementById('result').innerText="Please enter a valid weight";
    return;
   }
    if(height<=0 ||isNaN(height)){
    document.getElementById('result').innerText="Please enter a valid height";
    return;
   }
let bmi= weight/(height*height);

let category="";
if(bmi<18.5){
    category="Underweight"
} else if(bmi<25){
    category="Normal Weight"
} else if(bmi<30){
    category="Overweight"
} else{
    category="Obese"
}
document.getElementById("result").innerText="Your BMI is "+bmi.toFixed(2)+ " (" +category+")";
}