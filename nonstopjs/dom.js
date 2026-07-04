document.getElementById("heading1").innerHTML="DOM is Awesome";
console.log(document)
let p=document.getElementById("paragraph1")
p.innerHTML="Dom is easy to learn"
function addRow(){
    let table=document.getElementById("table1");
    let newRow=table.insertRow();
    let cell1=newRow.insertCell(0);
    let cell2=newRow.insertCell(1);
    let cell3=newRow.insertCell(2);
    cell1.innerHTML="Vikas";
    cell2.innerHTML=21;
    cell3.innerHTML=202

}
addRow();
console.log(document)