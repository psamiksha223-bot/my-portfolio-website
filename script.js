function showMessage(){
    alert("Welcome to my personal website!");
}
function changeTheme(){
    document.body.classlist.toggle("dark-mode");
}
const darkBtn=
document.getElementById("darkmode");
darkbtn.addEvenListener("click",function(){
    document.body.classlist.toggle("dark-mode");
});
