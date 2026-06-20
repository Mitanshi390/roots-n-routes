
    //dispaly name and logout 

const loggedInUser=JSON.parse(localStorage.getItem("loggedInUser"));
    const loginStatus=document.getElementById('loginStatus'); 

    if(loggedInUser){
    document.getElementById('displayName').textContent="Hi, "+loggedInUser.username;
    loginStatus.textContent="LogOut";
    loginStatus.href="#";
    loginStatus.addEventListener('click',function(e){
      e.preventDefault();
      logoutUser();
    });

  
  }
  else{
    displayName.textContent="Welcome";
    loginStatus.textContent="login";
    loginStatus.href="login.html";
  }
  function logoutUser(){
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out!");
    window.location.href = "login.html";
  } 


// mobile menu 
  
  function toggleNav() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("show");
  }

  
    

    






  


  
  