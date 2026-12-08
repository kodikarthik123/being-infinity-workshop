alert("Hello from JS");
const users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
];

let curId = 0;

function toggleUser() {
    if (curId === 0) {
        curId = 1;
    } else {
        curId = 0;
    }

    const userImage = document.getElementById("user-image");
    userImage.src = users[curId].image;
    userImage.alt = users[curId].name;

    const userName = document.getElementById("user-name");
    userName.innerText = users[curId].name;

    const userGender = document.getElementById("user-gender");
    userGender.innerText = users[curId].gender;
}

const toggleBtn = document.getElementById("toggle-user");
toggleBtn.addEventListener("click", toggleUser);

function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            const userImage = document.getElementById("user-image");
            userImage.src = data.results[0].picture.large;
            userImage.alt = data.results[0].name.first + " " + data.results[0].name.last;

            const userGender = document.getElementById("user-gender");
            userGender.innerText = data.results[0].gender;

            const userName = document.getElementById("user-name");
            userName.innerText = data.results[0].name.first + " " + data.results[0].name.last;
        });
}

const randomBtn = document.getElementById("random-user");
randomBtn.addEventListener("click", randomUser);