document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('.js-dialog');
  const openButton = document.querySelector('.js-open-modal');

  if (dialog && openButton) {
    openButton.addEventListener('click', (e) => {
      e.preventDefault(); 
      dialog.showModal(); 
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  
  const loginForm = document.querySelector('.login-form');
  const guestView = document.querySelector('.js-guest-view'); 
  const authView = document.querySelector('.js-auth-view');   
  const logoutButton = document.querySelector('.js-logout');  
  const usernameSpan = document.querySelector('.js-username');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault(); 
      
      const loginInput = loginForm.querySelector('input[name="login"]');
      const enteredLogin = loginInput.value; 
      
      usernameSpan.textContent = enteredLogin;
      
      if (dialog) dialog.close();
      
      guestView.style.display = 'none';
      authView.style.display = 'flex'; 
      
      loginForm.reset(); 
    });
  }


  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      authView.style.display = 'none';
      guestView.style.display = 'block'; 
      usernameSpan.textContent = ''; 
    });
  }

});