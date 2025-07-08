var add = document.querySelector("#add")
var h5 = document.querySelector("h5");
var check = 0

add.addEventListener("click", function() {
    if(check == 0){
        add.innerHTML = "<i class=\"ri-user-minus-line\"></i> Remove Friend"
        h5.innerText = "Friends";
        h5.style.color = "green"
        alert("Friend Request Sent!");
        check = 1
    } 
    else{
        add.innerHTML = "<i class=\"ri-user-add-line\"></i> Add Friend"
        h5.innerText = "Stranger";
        h5.style.color = "red"
        alert("Friend Removed!");
        check = 0
    }
});

