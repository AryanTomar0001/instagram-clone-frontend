
let logoutBtn = document.querySelector(".logoutBtn");

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("currentUserInfo");
    window.location.href = "index.html";
});

loadFooter("profile"); // footer bhi ab safe add hoga


//userData

let users = []

let names = [
  { username: "aryan_tomar", userFollower: "60K", userFollowing: "20" },
  { username: "rahul_verma", userFollower: "12K", userFollowing: "180" },
  { username: "shivam_singh", userFollower: "8.5K", userFollowing: "95" },
  { username: "rohit_kumar", userFollower: "25K", userFollowing: "310" },
  { username: "ankit_raj", userFollower: "4.2K", userFollowing: "60" },
  { username: "aman_gupta", userFollower: "15K", userFollowing: "210" },
  { username: "deepak_yadav", userFollower: "9K", userFollowing: "130" },
  { username: "sachin_mehta", userFollower: "18K", userFollowing: "145" },
  { username: "vishal_mishra", userFollower: "6.8K", userFollowing: "88" },
  { username: "prince_chauhan", userFollower: "3.4K", userFollowing: "40" },
  { username: "nitesh_sharma", userFollower: "11K", userFollowing: "170" },
  { username: "harsh_patel", userFollower: "7.1K", userFollowing: "92" },
  { username: "keshav_jain", userFollower: "5K", userFollowing: "75" },
  { username: "aditya_malhotra", userFollower: "22K", userFollowing: "260" },
  { username: "mohit_bansal", userFollower: "13K", userFollowing: "140" },
  { username: "karan_arora", userFollower: "9.9K", userFollowing: "110" },
  { username: "ravi_saxena", userFollower: "2.8K", userFollowing: "35" },
  { username: "alok_tripathi", userFollower: "16K", userFollowing: "190" },
  { username: "neeraj_kapoor", userFollower: "19K", userFollowing: "225" },
  { username: "yash_agrawal", userFollower: "10.5K", userFollowing: "120" }
];
// getting immages Data
for (let i = 0; i < 20; i++) {
    users.push(
        {
            userid: i,
            username: `${names[i].username}`,
            userFollower: `${names[i].userFollower}`,
            userFollowing: `${names[i].userFollowing}`,
            totalPosts: "6",
            posts: [{
                post: `https://picsum.photos/seed/${i}/400/400`
            }, {
                post: `https://picsum.photos/seed/${i + 1}/400/400`
            },
            {
                post: `https://picsum.photos/seed/${i + 2}/400/400`
            }, {
                post: `https://picsum.photos/seed/${i + 3}/400/400`
            }, {
                post: `https://picsum.photos/seed/${i + 4}/400/400`
            }, {
                post: `https://picsum.photos/seed/${i + 5}/400/400`
            }, {
                post: `https://picsum.photos/seed/${i + 6}/400/400`
            }],
            userProfile: `https://i.pravatar.cc/150?img=${i}`
        }
    )
}

let checkDummyUser=JSON.parse(localStorage.getItem("dummyUser")) ||[]
if(checkDummyUser.length==0){
localStorage.setItem("dummyUser",JSON.stringify(users))
}
//userDetails Update
let currentUser = JSON.parse(localStorage.getItem("currentUser"))
let currentUserInfo = JSON.parse(localStorage.getItem("currentUserInfo")) ||[]
if(currentUserInfo.length==0){
let UpdatedCurrentUser={
    name:currentUser.name,
    number:currentUser.number,
    password:currentUser.password,
    username:currentUser.username,
    userFollower:names[0].userFollower,
    userFollowing:names[0].userFollowing,
    posts:users[0].posts,
    totalPosts:names[0].totalPosts
}
localStorage.setItem("currentUserInfo",JSON.stringify(UpdatedCurrentUser))
}
let details_div = document.querySelector(".details")
let currentUserInfo1 = JSON.parse(localStorage.getItem("currentUserInfo")) ||[]
setTimeout(()=>{
details_div.innerHTML = `
            <div class="UserProfile">
                <img src="/Content/images/WhatsApp Image 2025-12-16 at 3.35.01 PM.jpeg" alt="">
            </div>
            <div class="FollowerDetails">
                <div class="userName">
                    <h4>${currentUserInfo1.name}</h4>
                </div>
                <div class="Count">
                    <h4>6</h4>
                    <h4>${currentUserInfo1.userFollower}</h4>
                    <h4>${currentUserInfo1.userFollowing}</h4>
                </div>
                <div class="countLabel">
                    <h5>posts</h5>
                    <h5>followers</h5>
                    <h5>following</h5>
                </div>
            </div>
`
let userPosts = document.querySelector(".posts")
currentUserInfo1.posts.forEach((data) => {
    userPosts.innerHTML += `
               <div class="post-card">
                <img src="${data.post}" alt="">
            </div>
   `
})

},1000/100)
