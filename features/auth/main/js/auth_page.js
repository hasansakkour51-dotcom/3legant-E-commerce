import { loadComponent } from '../../../../shared/js/components_files_getter.js';


loadComponent('signup_form', '../../components/signup_form/html/signup_form.html', 'Signup Form', setupToggle);
loadComponent('sign_in_form', '../../components/sign_in_form/html/sign_in_form.html', 'Sign In Form', setupToggle);
loadComponent('signup_image', '../../components/signup_image/html/signup_image.html', 'Sign In Form',);

function setupToggle() {
  const signupForm = document.getElementById("signup_form");
  const signinForm = document.getElementById("sign_in_form");
  const showSignin = document.getElementById("show_signin");
  const showSignup = document.getElementById("show_signup");

  if (showSignin && showSignup) {
    signupForm.style.display = "block";

    showSignin.addEventListener("click", function (e) {
      e.preventDefault();
      signupForm.style.display = "none";
      signinForm.style.display = "block";
    });

    showSignup.addEventListener("click", function (e) {
      e.preventDefault();
      signinForm.style.display = "none";
      signupForm.style.display = "block";
    });
  }
}
