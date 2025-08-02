// Get By ID
const addUserBtn = document.getElementById("addUser")
const addBtn = addUserBtn.innerText
const usernameTextField = document.getElementById("username")
const recordsDisplay = document.getElementById("records")

// Store Object,array etc.
let userArray = [];

// Store ID or Index For Edit
let edit_index = null;

// To get object its type still string
let objstr = localStorage.getItem('username')
if (objstr != null) {
    // Convert string to object
    userArray = JSON.parse(objstr)
}

// Call display function
displayInfo();

// Add Eventlistner
addUserBtn.onclick = ()=> {
        const userInput =usernameTextField.value
    if (edit_index != null) {
        // edit
        userArray.splice(edit_index,1,{'name' : userInput})
        edit_index = null
    } else {
        // insert
        userArray.push({'name' : userInput})
    }

    saveInfo(userArray)
    // To Inputfield is empty after click Add button
    usernameTextField.value = '';
    // After click on Save changes button
    addUserBtn.innerText = addBtn
}

// Function for save temporary data on chrome
function saveInfo(userArray) {
    // Convert Object to string
    let str = JSON.stringify(userArray)
    // To store localstorage
    localStorage.setItem('username' , str)
    displayInfo()
}

// Function for Display To Do list
function displayInfo() {
    let statement ='';
    userArray.forEach((username,i) => {
        statement += `<tr>
      <th scope="row">${i+1}</th>
      <td>${username.name}</td>
      <td> <i class="btn text-white fa fa-edit btn-info mx-2" onClick ='editInfo(${i})'></i> <i class="btn btn-danger text-white fa fa-trash" onclick ='deleteInfo(${i})'></i> </td>
    </tr>`
    });
    recordsDisplay.innerHTML = statement;
}

// Function for Edit records
function editInfo(index) {
    edit_index = index;
    usernameTextField.value = userArray[index].name
    addUserBtn.innerText = 'Save Changes';
    usernameTextField.focus();
}

// Function for Delete records
function deleteInfo(index) {
    userArray.splice(index,1)
    saveInfo(userArray)
}