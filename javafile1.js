

const form = document.getElementById("recruitment-form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const fullname = document.querySelector("input[name='fullname']").value;
    const branch = document.querySelector("input[name='branch']").value;

const selectedDomain = document.querySelector("input[name='interest']:checked");
if(!selectedDomain){
    alert("Please select a domain");
    return;
}
localStorage.setItem("studentName", fullname);
localStorage.setItem("studentBranch", branch);
localStorage.setItem("studentDomain", selectedDomain.value);
if(selectedDomain.value ==="Core") {
    window.location.href ="file2.html";
}
else if(selectedDomain.value==="Web Development") {
    window.location.href ="file3.html";
}
else{
    window.location.href = "file4.html";
}
});