const searchInput = document.getElementById('search-input')
const submitButton = document.querySelector('.search-btn')
const profileCardContainer = document.querySelector('.profile-card')

const profileImg = document.querySelector('.profile-image img')
const profileName = document.querySelector('.profile-name')
const profileUserName = document.querySelector('.username')
const profileGitUrl = document.querySelector('.github-url')
const profileFollowers = document.getElementById('followers')
const profileFollowing = document.getElementById('following')
const profileRepos = document.getElementById('repos')
const profileDate = document.querySelector('.date')

submitButton.addEventListener('click', function () {
    profileCardContainer.innerHTML = ''
    let inputValue = searchInput.value.trim();
    generateProfileCard(inputValue)
    inputValue = '';

})


function generateProfileCard(userName) {

    fetch(`https://api.github.com/users/${userName}`).then((rawData) => rawData.json()).then((data) => {
        const objData = data;
        // console.log(objData);


        const profileHeader = document.createElement('div');
        profileHeader.className = 'profile-header';

        const profileImage = document.createElement('div');
        profileImage.className = 'profile-image';

        const img = document.createElement('img');
        img.src = `${objData.avatar_url}`;
        img.alt = '';

        profileImage.appendChild(img);

        const profileInfo = document.createElement('div');
        profileInfo.className = 'profile-info';

        const profileName = document.createElement('div');
        profileName.className = 'profile-name';
        profileName.textContent = `${objData.name}`;

        const username = document.createElement('div');
        username.className = 'username';
        username.textContent = `${objData.login}`;

        const githubUrl = document.createElement('a');
        githubUrl.className = 'github-url';
        githubUrl.href = `${objData.html_url}`;
        githubUrl.target = '_blank';
        githubUrl.textContent = `${objData.url}`;

        profileInfo.appendChild(profileName);
        profileInfo.appendChild(username);
        profileInfo.appendChild(githubUrl);

        profileHeader.appendChild(profileImage);
        profileHeader.appendChild(profileInfo);

        profileCardContainer.append(profileHeader)

        // ---- profile-stats ----
        const profileStats = document.createElement('div');
        profileStats.className = 'profile-stats';

        const statItem1 = document.createElement('div');
        statItem1.className = 'stat-item';

        const followers = document.createElement('div');
        followers.id = 'followers';
        followers.className = 'stat-number';
        followers.textContent = `${objData.followers}`;

        const followersLabel = document.createElement('div');
        followersLabel.className = 'stat-label';
        followersLabel.textContent = 'Followers';

        statItem1.appendChild(followers);
        statItem1.appendChild(followersLabel);

        const statItem2 = document.createElement('div');
        statItem2.className = 'stat-item';

        const following = document.createElement('div');
        following.id = 'following';
        following.className = 'stat-number';
        following.textContent = `${objData.following}`;

        const followingLabel = document.createElement('div');
        followingLabel.className = 'stat-label';
        followingLabel.textContent = 'Following';

        statItem2.appendChild(following);
        statItem2.appendChild(followingLabel);

        const statItem3 = document.createElement('div');
        statItem3.className = 'stat-item';

        const repos = document.createElement('div');
        repos.id = 'repos';
        repos.className = 'stat-number';
        repos.textContent = `${objData.public_repos}`;

        const reposLabel = document.createElement('div');
        reposLabel.className = 'stat-label';
        reposLabel.textContent = 'Repositories';

        statItem3.appendChild(repos);
        statItem3.appendChild(reposLabel);

        profileStats.appendChild(statItem1);
        profileStats.appendChild(statItem2);
        profileStats.appendChild(statItem3);

        profileCardContainer.append(profileStats)

        // ---- creation-date ----
        const creationDate = document.createElement('div');
        creationDate.className = 'creation-date';

        const label = document.createElement('div');
        label.className = 'label';
        label.textContent = 'Member Since';

        const date = document.createElement('div');
        date.className = 'date';
        date.textContent = `${objData.created_at.split('T')[0]}`;

        creationDate.appendChild(label);
        creationDate.appendChild(date);

        profileCardContainer.append(creationDate)

    }

    ).catch((err) => console.log("Incorrect User Name")
    )

}

