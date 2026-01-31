// var city="pokhhara";
// var city="kathmandu";
// console.log(city)

// let age=20;
// age=15;
// console.log(age)

// let morning="goodmorning";
// let time=9;
// const evening=5;
// if(time>evening){
//     console.log("good morning")
// } 
// else{
//     console.log(" you are wrong ")
// }

function checkTime(){
     let value= document.getElementById("inputField").value
     const time=5;
     if(value==""){
        document.getElementById("display").innerText="please enter the time.........."
     }
     else if(value>=time && value<12){
        document.getElementById("display").innerText="GoodMorning⏰⌚"
     }
     else if(value>=12 && value<18){
        document.getElementById("display").innerText="GoodAfternoon⏲⏲⏲⏱⏰⏰"
     }
     else if( value >=18 && value <22){
        document.getElementById("display").innerText="Good evening🖼🎭🎭🎭🎪"
     }
     else{
        document.getElementById("display").innerText="Goodnight🖼🎭🎭🎭🎪"

     }
}