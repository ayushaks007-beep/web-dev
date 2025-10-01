let index=0;
let colors=["red","blue","green","yellow","purple"];

let mybutton =document.getElementById("btn");
let mycontainer =document.getElementsByClassName("container")[0];

mybutton.addEventListener("click",() =>{
mycontainer.style.backgroundColor=colors[index++];
if(index > colors.length -1){
    index=0;
}
}
);




    