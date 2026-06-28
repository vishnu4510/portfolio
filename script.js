const roles = [
    "QA Automation Engineer",
    "Playwright Tester",
    "Manual Tester",
    "Software Tester"
];

let index = 0;

setInterval(() => {

    document.getElementById("typing-text").textContent = roles[index];

    index++;

    if(index === roles.length){
        index = 0;
    }

},2000);