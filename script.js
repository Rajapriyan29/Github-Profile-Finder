function searchProfile(){

    let username = document.getElementById("username").value;

    fetch(`https://api.github.com/users/${username}`)

    .then(response => {
        if(!response.ok){
            throw new Error("User Not Found");
        }
        return response.json();
    })

    .then(data => {

        document.getElementById("result").innerHTML = `

        <div class="profile">

            <img src="${data.avatar_url}" width="150">

            <h2>${data.name || data.login}</h2>

            <h3>@${data.login}</h3>

            <p>${data.bio || "No Bio Available"}</p>

            <p>
             Location : ${data.location || "Not Available"}
            </p>

            <p>
             Followers : ${data.followers}
            </p>

            <p>
            Following : ${data.following}
            </p>

            <p>
             Public Repositories : ${data.public_repos}
            </p>

            <a href="${data.html_url}" target="_blank">
            Visit GitHub Profile
            </a>

        </div>

        `;

    })

    .catch(error =>{

        alert("GitHub User Not Found");

    });

}