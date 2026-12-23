//NOTE --- i just did not feel like making good code today, so it's hardcoded :)

let checklist = document.getElementById("checklist");

function enableCheckbox(id) {
    let checkbox = document.getElementById(id);
    let parentButton = checkbox.parentElement.children[1];
    checkbox.setAttribute("style", "display:block;margin-left:5%;");
    parentButton.innerText = "-";
    parentButton.setAttribute("onclick", parentButton.getAttribute("onclick").replace("enable","disable"));
}

function disableCheckbox(id) {
    let checkbox = document.getElementById(id);
    let parentButton = checkbox.parentElement.children[1];
    checkbox.setAttribute("style", "display:none;margin-left:5%;");
    parentButton.innerText = "+";
    parentButton.setAttribute("onclick", parentButton.getAttribute("onclick").replace("disable", "enable"));
}