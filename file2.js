const form =document.getElementById("quiz-form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let score=0;
    //Question1
    const q1= document.querySelector("input[name='q1']:checked");
    if(q1 && q1.value==="b") 
        score++;

    //Question2
    const q2= document.querySelector("input[name='q2']:checked");
    if(q2 && q2.value==="b") 
        score++;

    //Question3
    const q3= document.querySelector("input[name='q3']:checked");
    if(q3 && q3.value==="b") 
        score++;
    
    //Question4
    const q4= document.querySelector("input[name='q4']:checked");
    if(q4 && q4.value==="c") 
        score++;
    
    //Question5
    const q5= document.querySelector("input[name='q5']:checked");
    if(q5 && q5.value==="a") 
        score++;
    
    //Question6
    const q6= document.querySelector("input[name='q6']:checked");
    if(q6 && q6.value==="b") 
        score++;
    
    //Question7
    const q7= document.querySelector("input[name='q7']:checked");
    if(q7 && q7.value==="a") 
        score++;
    
    localStorage.setItem("studentScore", score);
    window.location.href="result.html";
});