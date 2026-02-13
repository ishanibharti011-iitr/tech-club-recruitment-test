const form =document.getElementById("quiz-form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let score=0;
    //Question1
    const s1= document.querySelector("input[name='s1']:checked");
    if(s1 && s1.value==="a") 
        score++;
    
    //Question2
    const s2= document.querySelector("input[name='s2']:checked");
    if(s2 && s2.value==="b") 
        score++;
    
    //Question3
    const s3= document.querySelector("input[name='s3']:checked");
    if(s3 && s3.value==="c") 
        score++;
    
    //Question4
    const s4= document.querySelector("input[name='s4']:checked");
    if(s4 && s4.value==="b") 
        score++;
    
    //Question5
    const s5= document.querySelector("input[name='s5']:checked");
    if(s5 && s5.value==="c") 
        score++;
    
    //Question6
    const s6= document.querySelector("input[name='s6']:checked");
    if(s6 && s6.value==="a") 
        score++;
    
    //Question7
    const s7= document.querySelector("input[name='s7']:checked");
    if(s7 && s7.value==="a") 
        score++;
    
    localStorage.setItem("studentScore", score);
    window.location.href="result.html";
});