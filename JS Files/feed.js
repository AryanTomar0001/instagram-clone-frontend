let postContainer = document.querySelector("#postContainer")
let StoryContainer = document.querySelector("#StoryContainer")



let posts = JSON.parse(localStorage.getItem("posts"));
if (!posts) {
    posts = [];
    for (let i = 1; i <= 50; i++) {
        posts.push({
            id:i,
            username: `user_${i}`,
            userImg: `https://i.pravatar.cc/150?img=${i}`,
            postImg: `https://picsum.photos/seed/${i}/400/400`,
            caption: `This is post number ${i} 🚀`,
            like:false,
            bookMark:false,
            follow:false
        });
    }
    localStorage.setItem("posts", JSON.stringify(posts));
}
const storys = [];

for (let i = 0; i < 11; i++) {
    storys.push(
        {
            userImg: `https://i.pravatar.cc/150?img=${(i) + 50}`,
            storyImg:`https://picsum.photos/seed/${(i)+20}/400/400`
        }
    )
}


//Story 
storys.forEach((data) => {
    StoryContainer.innerHTML += `
        <div class="story" data-story="${data.storyImg}">
            <img src="${data.userImg}" alt="">
        </div>
    `;
});

const storyView = document.getElementById("storyView");
const storyImage = document.getElementById("storyImage");
const closeStory = document.getElementById("closeStory");

StoryContainer.addEventListener("click", (e) => {
    const story = e.target.closest(".story");
    if (!story) return;

    const img = story.getAttribute("data-story");
    storyImage.src = img;
    storyView.style.display = "flex";
    setTimeout(() => {
    storyView.style.display = "none";
}, 5000);
});
closeStory.addEventListener("click", () => {
    storyView.style.display = "none";
    storyImage.src = "";
});


//postsUploads
posts.forEach((data) => {
    postContainer.innerHTML += `
                <div class="post-card" data-id="${data.id}">

                <div class="card-header">
                    <div class="user-info">
                        <img src="${data.userImg}" alt="" >
                        <span class="username">${data.username}</span>
                    </div>
                <button class="followBtn ${data.follow?'followedcolorBtn':'followBtnColor'}">${data.follow?'Following':'Follow'}</button>
                </div>

                <div class="card-main doubleClickLike">
                    <img src="${data.postImg}" alt="">
                </div>
                <div class="card-footer">
                    <div class="left-icons">
                    <i class="${data.like ?'fa-solid likeButtonCSS':'fa-regular'} fa-heart likeButton"></i>
                    <i class="fa-regular fa-comment"></i>
                    <i class="fa-solid fa-paper-plane"></i>
                    </div>
                    <i class="${data.bookMark ? 'fa-solid':'fa-regular'} fa-bookmark savedPost"></i>
                </div>
            <div class="Caption">
                <p><b>${data.username}</b> ${data.caption}</p>
            </div>
            </div>
    `
})

postContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("likeButton")) {return ;}

    let postCard=e.target.closest(".post-card")
    let postId=Number(postCard.dataset.id);
    let post=posts.find(p=>p.id==postId)
    post.like=!post.like;
    localStorage.setItem("posts",JSON.stringify(posts))

    e.target.classList.toggle("fa-solid",post.like);
    e.target.classList.toggle("fa-regular",!post.like)
    e.target.classList.toggle("likeButtonCSS",post.like);
});

let lastTapTime=0;
postContainer.addEventListener("click",(e)=>{
    const imageContainer=e.target.closest(".doubleClickLike")
    if(!imageContainer){return;}

    let postCard=e.target.closest(".post-card")
    let postId=Number(postCard.dataset.id);
    let post=posts.find(p=>p.id===postId);
    console.log(postId)
    let currentTime=new Date().getTime();
    const tapLength=currentTime-lastTapTime;
    if(tapLength<=300 && tapLength>0){
        let likeBtn=postCard.querySelector(".likeButton")
        post.like=!post.like
        localStorage.setItem("posts",JSON.stringify(posts))
        likeBtn.classList.toggle("likeButtonCSS", post.like)
        likeBtn.classList.toggle("fa-regular", !post.like)
        likeBtn.classList.toggle("fa-solid", post.like)

    }
    lastTapTime=currentTime

})


//follow button toggle
postContainer.addEventListener("click",(e)=>{

    if(!e.target.classList.contains("followBtn")) return;
    let postCard=e.target.closest(".post-card")
    let id=Number(postCard.dataset.id)
    let post=posts.find(data=>data.id===id)
    post.follow=!post.follow;
    localStorage.setItem("posts",JSON.stringify(posts));
    e.target.innerText=post.follow?"following":"Follow";
    e.target.style.color=post.follow?"black":"#0095f6";

})


//bookmark

postContainer.addEventListener("click",(e)=>{
    if(!e.target.classList.contains('savedPost')) return;
    let Postcard=e.target.closest(".post-card")
    let cardId=Number(Postcard.dataset.id)
    let post=posts.find(p=>p.id===cardId)
    post.bookMark=!post.bookMark;
    localStorage.setItem("posts",JSON.stringify(posts));
    e.target.classList.toggle("fa-solid",post.bookMark)
    e.target.classList.toggle("fa-regular",!post.bookMark);

});
loadFooter("feed");
