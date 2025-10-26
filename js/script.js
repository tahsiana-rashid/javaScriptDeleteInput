// let pHeading = document.getElementById("e")
// console.log(pHeading);


// let reviewContainer= document.getElementById("reviewContainer")
// let reviewInput =document.getElementById("reviewInput")
// let addReviewBtn= document.getElementById("addReviewBtn")

// addReviewBtn.addEventListener("click", ()=>{

//     let reviewInput1 = reviewInput.value;
//     // console.log(reviewInput1);
//     let paragraph =document.createElement("p");
//     paragraph.innerText = reviewInput1;
//     reviewContainer.appendChild(paragraph)
//     reviewInput.value=" "
    

// })

let deleteContent = document.getElementById("deleteContent")
let deleteInput =document.getElementById("deleteInput")
let deleteBtn =document.getElementById("deleteBtn")

deleteInput.addEventListener("keyup",()=>{
    if (deleteInput.value == "delete"){
        deleteBtn.removeAttribute("disabled");
    }
    else{
        deleteBtn.setAttribute("disabled" , true);
    }
    deleteBtn.addEventListener("click", () =>{
        deleteContent.style.display= "none";
        deleteInput.value=" ";

    })
})