function loadFooter(active) {
    const footerHTML = `
        <div class="footer-div">
            <i class="fa-solid fa-house ${active === "feed" ? "active" : ""}" data-link="feed.html"></i>
            <i class="fa-solid fa-magnifying-glass ${active === "search" ? "active" : ""}" data-link="UserSearchPage.html"></i>
            <i class="fa-solid fa-square-plus"></i>
            <i class="fa-regular fa-heart"></i>
            <i class="fa-regular fa-user ${active === "profile" ? "active" : ""}" data-link="userInfo.html"></i>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", footerHTML);

    document.querySelectorAll(".footer-div i").forEach(icon => {
        icon.addEventListener("click", () => {
            const link = icon.dataset.link;
            if (link) {
                window.location.href = link;
            }
        });
    });
}


