let checklist = document.getElementById('checklist');
let totalCheckedText = document.getElementById("totalChecked");
let totalCheckboxes = 0;
let countedCheckboxes = 0;

function recursiveRecountCheckedBoxes(parent, isTop = false) {
    for (let i = ((isTop) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        if (child.children.length == 1) {
            if (child.children[0].checked) countedCheckboxes++;
        } else {
            recursiveRecountCheckedBoxes(child);
        }
    }
}
function recountCheckedBoxes() {
    countedCheckboxes = 0;
    recursiveRecountCheckedBoxes(checklist, true);
    totalCheckedText.innerText = countedCheckboxes + "/" + totalCheckboxes + " Checked";
    if (countedCheckboxes == totalCheckboxes){
	totalCheckedText.setAttribute("style","background-color:#ffa800;width:10%;margin:0px auto;");
    }else{
	totalCheckedText.setAttribute("style","width:10%;margin:0px auto;");
    }
}
function enableDropdown(button) {
    let parent = button.parentElement;
    button.innerText = "-";
    button.setAttribute("onclick", "disableDropdown(this);");
    for (let i = 2; i < parent.children.length; i++) {
        parent.children[i].setAttribute("style", "display:block;margin-left:5%;");
    }
}
function disableDropdown(button) {
    let parent = button.parentElement;
    button.innerText = "+";
    button.setAttribute("onclick", "enableDropdown(this);");
    for (let i = 2; i < parent.children.length; i++) {
        parent.children[i].setAttribute("style", "display:none;margin-left:5%;");
    }
}

function recursiveCheckChildren(parent, value) {
    if (parent.children.length == 1) return;
    for (let i = 2; i < parent.children.length; i++) {
        let child = parent.children[i];
        child.children[0].checked = value;
        recursiveCheckChildren(child, value); 
    }
}
function recursiveCheckParent(parent) {
    if (parent.getAttribute('id') == "checklist") return;
    let allSibilingsChecked = true;
    for (let i = 2; i < parent.parentElement.children.length; i++) {
        let sibiling = parent.parentElement.children[i];
        if (sibiling.children[0].checked == false) {
            allSibilingsChecked = false;
            break;
        }
    }
    if (allSibilingsChecked) {
        parent.parentElement.children[0].checked = true;
        recursiveCheckParent(parent.parentElement, true);
    }
}
function recursiveUncheckParent(child) {
    if (child.parentElement.getAttribute('id') == "checklist") return;
    if (!child.parentElement.children[0].checked) return;
    child.parentElement.children[0].checked = false;
    recursiveUncheckParent(child.parentElement);
}
function checkboxChanged(checkbox) {
    let parent = checkbox.parentElement;
    if (checkbox.checked) {
        recursiveCheckChildren(parent, true);
        recursiveCheckParent(parent);
    } else {
        recursiveCheckChildren(parent, false);
        recursiveUncheckParent(parent);
    }
    recountCheckedBoxes();
}

function recursiveCollapseAll(parent, isTop = false) {
    for (let i = ((isTop) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        if (child.parentElement.getAttribute('id') != "checklist") {
            child.setAttribute("style", "display:none;margin-left:5%;");
        }
        if (child.children.length != 1) {
            child.children[1].innerText = "+";
            child.children[1].setAttribute("onclick", "enableDropdown(this);");
            recursiveCollapseAll(child);
        }
    }
}
function recursiveExpandAll(parent, isTop = false) {
    for (let i = ((isTop) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        if (child.parentElement.getAttribute('id') != "checklist") {
            child.setAttribute("style", "display:block;margin-left:5%;");
        }
        if (child.children.length != 1) {
            child.children[1].innerText = "-";
            child.children[1].setAttribute("onclick", "disableDropdown(this);");
            recursiveExpandAll(child);
        }
    }
}
function recursiveCheckAll(parent, value, isTop = false) {
    for (let i = ((isTop) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        child.children[0].checked = value;
        if (child.children.length != 1) {
            recursiveCheckAll(child,value);
        }
    }
    recountCheckedBoxes();
}

let copyBox = document.getElementById("copyBox");
copyBox.addEventListener("focus", () => {
    copyBox.select();
});
function recursiveSave(parent, prevURL, isTop = false) {
    for (let i = ((isTop) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        if (child.children[0].checked) {
            prevURL += "1";
        } else {
            prevURL += "0";
        }
        if (child.children.length != 1) {
            prevURL = recursiveSave(child, prevURL);
        }
    }
    return prevURL;
}
function saveChecklist() {
    copyBox.value = "https://west8590.github.io/completionchecklist/?d=" + recursiveSave(checklist,"",true);
    copyBox.select();
}


function getChildList(parent, prevChildList = []) {
    for (let i = ((prevChildList.length == 0) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        prevChildList.push(child);
        if (child.children.length != 1) {
            getChildList(child, prevChildList);
        }
    }
    return prevChildList;
}

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const loadedData = urlParams.get('d');

if (loadedData) {
    let childList = getChildList(checklist);
    for (let i = 0; i < loadedData.length; i++) {
        childList[i].children[0].checked = ((loadedData.charAt(i) == "1") ? true : false);
    }
}


function recursiveNonDirectoryCount(parent, isTop = false) {
    for (let i = ((isTop == true) ? 0 : 2); i < parent.children.length; i++) {
        let child = parent.children[i];
        if (child.children.length == 1) {
            totalCheckboxes++;
        } else {
            recursiveNonDirectoryCount(child);
        }
    }
}
recursiveNonDirectoryCount(checklist, true)
recountCheckedBoxes();