var Name = document.getElementById("name")
var Age = document.getElementById("age")
var Course = document.getElementById("course")
var Email = document.getElementById("email")

var Table = document.getElementById("table")
function adddata(){
    var Gender = document.querySelector('input[name="Gender"]:checked')
    var tablerow = document.createElement("tr")
    tablerow.innerHTML = `<td class="one">${Name.value}</td>
                            <td class="one">${Age.value}</td>
                            <td class="one">${Course.value}</td>
                            <td class="one">${Gender.value}</td>
                            <td class="one">${Email.value}</td>
                            <td class="one"><button id = "del" onclick="deletedata(this)">Delete</button></td>`
    Table.append(tablerow)
    document.getElementById("form").reset()
}

function deletedata(button){
    button.parentElement.parentElement.remove()
}