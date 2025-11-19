// setTimeout(()=>{
//     console.log('hello');
// },2000);

// console.log("world");

setInterval(() => {
   let date = new Date();

document.getElementById("hours").innerHTML=date.getHours();
document.getElementById("min").innerHTML=date.getMinutes();
document.getElementById("sec").innerHTML=date.getSeconds();
}, 1000)


// console.log(Date().hours)