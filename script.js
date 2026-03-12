function calculateAge(){

let dob=document.getElementById("dob").value;

if(dob==""){
document.getElementById("result").innerHTML="Please select date of birth";
return;
}

let birthDate=new Date(dob);
let today=new Date();

let age=today.getFullYear()-birthDate.getFullYear();
let month=today.getMonth()-birthDate.getMonth();
let day=today.getDate()-birthDate.getDate();

if(day<0){
month--;
day+=30;
}

if(month<0){
age--;
month+=12;
}

document.getElementById("result").innerHTML=
"Your Age is "+age+" Years "+month+" Months "+day+" Days";

}