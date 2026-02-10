var add = document.querySelector("#add")
var friendStatus = document.querySelector("#friend-status");
var check = 0

add.addEventListener("click", function() {
    if(check == 0){
        add.innerHTML = "<i class=\"ri-user-minus-line\"></i> Remove Friend"
        friendStatus.innerText = "Friends";
        friendStatus.style.color = "green"
        alert("Friend Request Sent!");
        check = 1
    } 
    else{
        add.innerHTML = "<i class=\"ri-user-add-line\"></i> Add Friend"
        friendStatus.innerText = "Stranger";
        friendStatus.style.color = "red"
        alert("Friend Removed!");
        check = 0
    }
});

