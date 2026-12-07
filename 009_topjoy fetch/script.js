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

let messages = []

const massagebox = document.querySelector('#massagebox')
const massageButton = document.querySelector('#massageButton')

window.addEventListener('DOMContentLoaded',fetchuzik)
massageButton.addEventListener('click',ujUzenet)    

async function fetchuzik() {
    try {
        
        const uzik =await fetch('./uzik.csv')
        //console.log(uzik);
        const uzikText= await uzik.text()
        //console.log(uzikText);
        messages=uzikText.split('\n').map((sor) => sor.trim())
        console.log(messages)
        
    } catch (error) {
        console.log(error);

        
    }
}

//console.log(massageButton,massagebox);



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