let morebtn=document.querySelector(".more-btn");

morebtn.addEventListener("click",(e)=>{
   console.log(e.target);
}) 

let home=document.querySelector(".home-link");
let about=document.querySelector(".about-link");
let project=document.querySelector(".project-link");
let contact=document.querySelector(".contact-link");

home.addEventListener("click",(e)=>{
    console.log("Home clicked");
});

about.addEventListener("click",(e)=>{
    console.log("about clicked");
});

project.addEventListener("click",(e)=>{
    console.log("project clicked");
});
contact.addEventListener("click",(e)=>{
    console.log("contact clicked");
});

// let currmode="light";
// let rightbtn=document.querySelector(".right-btn");
// console.log(rightbtn);

// rightbtn.addEventListener("click",(evt)=>{
// if(currmode==="light"){
//     currmode="dark";
//     // document.querySelector("body").style.backgroundColor="black";
//     document.body.classList.add(".light-mode");
// }
// else{
//     currmode="light";
//     //  document.querySelector("body").style.backgroundColor="white";
//     document.body.classList.remove(".light-mode");
// }
// console.log(currmode);
// })

