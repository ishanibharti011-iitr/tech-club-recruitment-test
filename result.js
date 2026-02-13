

const fullname =localStorage.getItem("studentName");
const branch = localStorage.getItem("studentBranch");
const score = localStorage.getItem("studentScore");

document.getElementById("result-name").textContent= fullname;
document.getElementById("result-branch").textContent=branch;
document.getElementById("result-score").textContent=score;

const feedback=document.getElementById("feedback");
if(score>=5) {
    feedback.textContent="Excellent performance! You are shortlisted";
}
else if(score>=3){
    feedback.textContent="Good attempt! We appreciate your efforts";
}
else {
    feedback.textContent="Keep learning and try again";
}

