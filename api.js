function getUser() {

    fetch("https://randomuser.me/api/?results=3")
        .then((rawData) => rawData.json())
        .then((data) => {
            document.querySelector('.users').innerHTML = '';
            data.results.forEach(function (user) {

                const card = document.createElement('div');
                card.className = "bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-700";

                const headerBg = document.createElement('div');
                headerBg.className = "h-32 bg-gradient-to-r from-blue-600 to-purple-700";
                card.appendChild(headerBg);

                const profileSection = document.createElement('div');
                profileSection.className = "relative px-6 pb-6";
                card.appendChild(profileSection);

                const avatarWrapper = document.createElement('div');
                avatarWrapper.className = "flex justify-center -mt-16 mb-4";
                profileSection.appendChild(avatarWrapper);

                const avatarImg = document.createElement('img');
                avatarImg.src = user.picture.large;
                avatarImg.alt = "User Avatar";
                avatarImg.className = "w-24 h-24 rounded-full border-4 border-gray-800 shadow-lg";
                avatarWrapper.appendChild(avatarImg);

                const userName = document.createElement('h2');
                userName.className = "text-2xl font-bold text-center text-white";
                userName.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
                profileSection.appendChild(userName);

                const userHandle = document.createElement('p');
                userHandle.className = "text-center text-gray-400 text-sm mb-4";
                userHandle.textContent = `@${user.login.username}`;
                profileSection.appendChild(userHandle);

                const statsGrid = document.createElement('div');
                statsGrid.className = "grid grid-cols-3 gap-4 mb-6 text-center";
                profileSection.appendChild(statsGrid);

                function createStat(value, label) {
                    const statDiv = document.createElement('div');

                    const statValue = document.createElement('p');
                    statValue.className = "text-xl font-bold text-blue-400";
                    statValue.textContent = value;

                    const statLabel = document.createElement('p');
                    statLabel.className = "text-xs text-gray-500";
                    statLabel.textContent = label;

                    statDiv.appendChild(statValue);
                    statDiv.appendChild(statLabel);

                    return statDiv;
                }

                const actions = document.createElement('div');
                actions.className = "flex gap-3";
                profileSection.appendChild(actions);

                const followBtn = document.createElement('button');
                followBtn.className = "flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition";
                followBtn.textContent = "Follow";
                actions.appendChild(followBtn);

                const messageBtn = document.createElement('button');
                messageBtn.className = "flex-1 bg-gray-700 hover:bg-gray-600 text-gray-100 font-semibold py-2 px-4 rounded-lg transition";
                messageBtn.textContent = "Message";
                actions.appendChild(messageBtn);

                document.querySelector('.users').appendChild(card);
            })
        })
}

getUser();

document.querySelector('#refreshBtn').addEventListener("click", function () {
    getUser();
})
