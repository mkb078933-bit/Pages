function signUp(){
    let username = document.getElementById('signUpUsername').value;
    let name = document.getElementById('signUpname').value;
    let password = document.getElementById('signUpPassword').value;
    let age = document.getElementById('signUpAge').value;
    let city = document.getElementById('signUpUserCity').value;
    let img = document.getElementById('image').value;
    
    let user = {
        username: username,
        name: name,
        city: city,
        age: age,
        password: password,
        image: img
    }

    localStorage.setItem(username, JSON.stringify(user));

    alert("SignUp Successfully");
}


function login(){
    let loginUsername = document.getElementById('loginUsername').value;
    let loginPassword = document.getElementById('loginPassword').value;

    let storedData = localStorage.getItem(loginUsername);

    if(storedData == null){
        alert('User does not exist');
        return;
    }

    let user = JSON.parse(storedData);

    if(user.username === loginUsername && user.password === loginPassword){
    
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        alert('Login Successful');
        
    } else {
        alert('Login Unsuccessful');
    }    
}

    
function HomePage(){
    let storedUsername = localStorage.getItem('currentUser');

    if (storedUsername) {
    
        let user = JSON.parse(storedUsername);
        
        document.getElementById('signUpUsername').innerText = "Username: " + user.username;
        document.getElementById('signUpname').innerText = "Name: " + user.name;
        document.getElementById('signUpAge').innerText = "Age: " + user.age;
        document.getElementById('signUpUserCity').innerText = "City: " + user.city;
        document.getElementById('img').src = user.image;

    } else {
        console.log("No user data found.");
    }}

    HomePage()


function LogOut(){
    localStorage.clear('storedUsername');
    alert("Logout successfully");
    window.location.href = "Signup.html"
}