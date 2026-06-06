const username = localStorage.getItem("username");

const userInfo = document.getElementById("userInfo");
const authArea = document.getElementById("authArea");

if(username){

    userInfo.innerHTML = `Halo, ${username}`;

    authArea.innerHTML = `
        <a href="#" id="logoutBtn">
            Logout
        </a>
    `;

    document
        .getElementById("logoutBtn")
        .addEventListener("click", function(e){

            e.preventDefault();

            localStorage.removeItem("username");

            alert("Logout berhasil");

            location.reload();

        });

}else{

    userInfo.innerHTML = "";

    authArea.innerHTML = `
        <a href="login/index.html">
            Login
        </a>
    `;

}