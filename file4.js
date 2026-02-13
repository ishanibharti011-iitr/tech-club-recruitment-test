const form =document.getElementById("quiz-form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let score=0;
    //Question1
    const p1= document.querySelector("input[name='p1']:checked");
    if(p1 && p1.value==="a") 
        score++;
    
    //Question2
    const p2= document.querySelector("input[name='p2']:checked");
    if(p2 && p2.value==="a") 
        score++;
    
    //Question3
    const p3= document.querySelector("input[name='p3']:checked");
    if(p3 && p3.value==="b") 
        score++;
    
    //Question4
    const p4= document.querySelector("input[name='p4']:checked");
    if(p4 && p4.value==="b") 
        score++;
    
    //Question5
    const p5= document.querySelector("input[name='p5']:checked");
    if(p5 && p5.value==="c") 
        score++;
    
    //Question6
    const p6= document.querySelector("input[name='p6']:checked");
    if(p6 && p6.value==="a") 
        score++;
    
    //Question7
    const p7= document.querySelector("input[name='p7']:checked");
    if(p7 && p7.value==="c") 
        score++;
    
    localStorage.setItem("studentScore", score);
    window.location.href="result.html";
});