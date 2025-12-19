loadFooter("profile");

let UsersAcUsersAccountsDiv = document.querySelector('#UsersAccountsDiv')

let users = JSON.parse(localStorage.getItem("dummyUser"))

function RenderUsers(list) {
    UsersAcUsersAccountsDiv.innerHTML = "";
    list.forEach((data) => {
        UsersAcUsersAccountsDiv.innerHTML += `
            <div class="Card_UserInfo" data-id=${data.userid}>
            <div class="profile_photo">
                <img src="${data.userProfile}" alt="" >
            </div>
            <div class="userName">
                <h3 >${data.username}</h3>
                <h5>${data.userFollower}</h5>
            </div>
        </div>`
    })
}
RenderUsers(users)

// searchInput
let SearchInput = document.querySelector("#SearchInput")
SearchInput.addEventListener("input", (e) => {
    let value = e.target.value.toLowerCase()
    let searchUsers = users.filter((data) => {
        return data.username.toLowerCase().startsWith(value)
    })
    RenderUsers(searchUsers)
})


//SpecificUser Data
UsersAcUsersAccountsDiv.addEventListener("click", (e) => {
    const clickedUser = e.target.closest(".Card_UserInfo")
    let currentClickId = Number(clickedUser.dataset.id);
    let CurrentclickedUser = users.find(data =>data.userid === currentClickId)
    if (CurrentclickedUser) {
        document.querySelector(".Main_div_searchpage").style.display = "none";
        let userInfoDiv = document.querySelector(".main-div")
        userInfoDiv.style.display = "inherit";
        userInfoDiv.innerHTML = `
                <div class="details">
            <div class="UserProfile">
                <img src="${CurrentclickedUser.userProfile}" alt="">
            </div>
            <div class="FollowerDetails">
                <div class="userName">
                    <h4>${CurrentclickedUser.username}</h4>
                </div>
                <div class="Count">
                    <h4>${CurrentclickedUser.totalPosts}</h4>
                    <h4>${CurrentclickedUser.userFollower}</h4>
                    <h4>${CurrentclickedUser.userFollowing}</h4>
                </div>
                <div class="countLabel">
                    <h5>posts</h5>
                    <h5>followers</h5>
                    <h5>following</h5>
                </div>
            </div>
            <div class="CloseButton">X</div>
        </div>
        <div class="posts"></div>
        `
        let userPosts = document.querySelector(".posts")
        userPosts.innerHTML = "";
        CurrentclickedUser.posts.forEach((data) => {
            userPosts.innerHTML += `
               <div class="post-card">
                <img src="${data.post}" alt="">
            </div>
   `
        let CloseButton=document.querySelector(".CloseButton")
        CloseButton.addEventListener("click",()=>{
            document.querySelector(".Main_div_searchpage").style.display = "inherit";
            userInfoDiv.style.display = "none";
        })

        })
    }
})

