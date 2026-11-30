// async function loadText(file) {
//   const response = await fetch("uzik.csv");
//   myDisplayer(await response.text());
//   //messages.push(response)
// }
// loadText()

// function myDisplayer(response){
//     messages.push[1]
//     //console.log(response,"dghfb");
//     for (let i = 0; i < response.length; i++) {
//         //console.log(response,"ioé");
//         console.log(response);
        
//         //messages.push(response[i])
        
//     }
    
// }

const messages = []

const massagebox = document.querySelector('#massagebox')
const massageButton = document.querySelector('#massageButton')

window.addEventListener('DOMContentLoaded',fetchuzik)

async function fetchuzik() {
    try {
        
        const uzik =fetch('./uzik.csv')
        //console.log(uzik);
        const uzikText= uzik.text()
        console.log(uzikText);
        
    } catch (error) {
        console.log(error);

        
    }
}


//console.log(massageButton,massagebox);
massageButton.addEventListener('click',ujUzenet)


function ujUzenet(){

    //const r = Math.ceil(Math.random()*10) 
    if (messages.length===0){
        massagebox.textContent= "nem található üzenet"
        }
        else{
        const r = Math.ceil(Math.random()*messages.length) 
        console.log(r);
    
        massagebox.textContent = messages[r-1]
        }
    
    
}