const form = document.querySelector('.form');
const logine1 = document.querySelector('.logine1');
const register = document.querySelector('.register');
const logine = document.querySelector('.logine');
const close_icon = document.querySelector('.close_icon');

register.addEventListener('click', ()=> {
    form.classList.add('active');
});


logine1.addEventListener('click', ()=> {
    form.classList.remove('active');
});

logine.addEventListener('click', ()=> {
    form.classList.add('active_logine');
});

close_icon .addEventListener('click', ()=> {
    form.classList.remove('active_logine');
});

// Import the functions you need from the SDKs you need
//   import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
//   import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
//   // TODO: Add SDKs for Firebase products that you want to use
//   // https://firebase.google.com/docs/web/setup#available-libraries

//   // Your web app's Firebase configuration
//   // For Firebase JS SDK v7.20.0 and later, measurementId is optional
//   const firebaseConfig = {
//     apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
//     authDomain: "gameplay-website.firebaseapp.com",
//     projectId: "gameplay-website",
//     storageBucket: "gameplay-website.firebasestorage.app",
//     messagingSenderId: "55160091818",
//     appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
//     measurementId: "G-PBHDE9FM95"
//   };

//   // Initialize Firebase
//   const app = initializeApp(firebaseConfig);
//   const analytics = getAnalytics(app);

//   //inputs
//     const email1 = document.getElementById('email1').value;
//     const password1 = document.getElementById('password1').value;

//   //submit button
//     const submit1 = document.getElementById('submit1');
//     submit1.addEventListener("click", function(event) {
//         event.preventDefault();
//         alert(5);
//     })



// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
// import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// // ...existing code
// const firebaseConfig = {
//   apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
//   authDomain: "gameplay-website.firebaseapp.com",
//   projectId: "gameplay-website",
//   storageBucket: "gameplay-website.firebasestorage.app",
//   messagingSenderId: "55160091818",
//   appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
//   measurementId: "G-PBHDE9FM95"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.querySelector('.form');
//   const logine1 = document.querySelector('.logine1');
//   const register = document.querySelector('.register');
//   const logine = document.querySelector('.logine');
//   const close_icon = document.querySelector('.close_icon');

//   if (register) register.addEventListener('click', ()=> form && form.classList.add('active'));
//   if (logine1)  logine1.addEventListener('click', ()=> form && form.classList.remove('active'));
//   if (logine)   logine.addEventListener('click', ()=> form && form.classList.add('active_logine'));
//   if (close_icon) close_icon.addEventListener('click', ()=> form && form.classList.remove('active_logine'));

//   // submit button (HTML uses id="submit" and inputs id="email" and id="password")
//   const submit = document.getElementById('submit');
//   if (submit) {
//     submit.addEventListener('click', function(event) {
//       event.preventDefault();
//       const email = document.getElementById('email')?.value || '';
//       const password = document.getElementById('password')?.value || '';
//       // validate
//       if (!email || !password) {
//         alert('Please enter email and password');
//         return;

//         createUserWithEmailAndPassword(auth, email, password)
//             .then((userCredential) => {
//             // Signed up 
//             const user = userCredential.user;
//             alert('User registered: ' + user.email);
//            // ...
//         })  
//             .catch((error) => {
//                 const errorCode = error.code;
//                 const errorMessage = error.message;
//     // ..
//   });

//       }
//       // handle login/register (placeholder)
//       alert('email: ' + email);
//     });
//   }
// });
// // ...existing code...



// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
// import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
//   authDomain: "gameplay-website.firebaseapp.com",
//   projectId: "gameplay-website",
//   storageBucket: "gameplay-website.firebasestorage.app",
//   messagingSenderId: "55160091818",
//   appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
//   measurementId: "G-PBHDE9FM95"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const auth = getAuth(app);

// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.querySelector('.form');
//   const logine1 = document.querySelector('.logine1');
//   const register = document.querySelector('.register');
//   const logine = document.querySelector('.logine');
//   const close_icon = document.querySelector('.close_icon');

//   // toggle forms
//   if (register) register.addEventListener('click', ()=> form && form.classList.add('active'));
//   if (logine1)  logine1.addEventListener('click', ()=> form && form.classList.remove('active'));
//   if (logine)   logine.addEventListener('click', ()=> form && form.classList.add('active_logine'));
//   if (close_icon) close_icon.addEventListener('click', ()=> form && form.classList.remove('active_logine'));

//   // LOGIN button
//   const submit = document.getElementById('submit');
//   if (submit) {
//     submit.addEventListener('click', function(event) {
//       event.preventDefault();
//       const email = document.getElementById('email')?.value || '';
//       const password = document.getElementById('password')?.value || '';
      
//       if (!email || !password) {
//         alert('Please enter email and password');
//         return;
//       }

//       // Firebase login
//       signInWithEmailAndPassword(auth, email, password)
//         .then((userCredential) => {
//           const user = userCredential.user;
//           alert('Login successful: ' + user.email);
//           // redirect to homepage after login
//           window.location.href = '../forall/homepage.html';
//         })
//         .catch((error) => {
//           alert('Login error: ' + error.message);
//         });
//     });
//   }

//   // REGISTER button
//   const registerBtn = document.querySelector('.regist .btn');
//   if (registerBtn) {
//     registerBtn.addEventListener('click', function(event) {
//       event.preventDefault();
//       // get register form inputs (fix selectors if ids are different)
//       const regUsername = document.querySelector('.regist input[type="text"]')?.value || '';
//       const regEmail = document.querySelector('.regist input[type="email"]')?.value || '';
//       const regPassword = document.querySelector('.regist input[type="password"]')?.value || '';

//       if (!regUsername || !regEmail || !regPassword) {
//         alert('Please fill all fields');
//         return;
//       }

//       // Firebase register
//       createUserWithEmailAndPassword(auth, regEmail, regPassword)
//         .then((userCredential) => {
//           const user = userCredential.user;
//           alert('Registration successful: ' + user.email);
//           // clear fields and switch to login
//           document.querySelector('.regist input[type="text"]').value = '';
//           document.querySelector('.regist input[type="email"]').value = '';
//           document.querySelector('.regist input[type="password"]').value = '';
//           form.classList.remove('active');
//         })
//         .catch((error) => {
//           alert('Registration error: ' + error.message);
//         });
//     });
//   }
// });

// firstpage.js








// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
// import { getAuth,sendPasswordResetEmail, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
//   authDomain: "gameplay-website.firebaseapp.com",
//   projectId: "gameplay-website",
//   storageBucket: "gameplay-website.firebasestorage.app",
//   messagingSenderId: "55160091818",
//   appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
//   measurementId: "G-PBHDE9FM95"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // Keep analytics if you need it
// const auth = getAuth(app);

// document.addEventListener('DOMContentLoaded', () => {
//   const formWrapper = document.querySelector('.form'); // Renamed to avoid conflict
//   const loginLink = document.querySelector('.logine'); // Button to open login form
//   const closeIcon = document.querySelector('.close_icon');
//   const registerSwitchLink = document.querySelector('.register'); // Link to switch to register form
//   const loginSwitchLink = document.querySelector('.logine1'); // Link to switch back to login form

// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.querySelector('.form');
//   const openRegister = document.querySelector('.register');
//   const openLogin = document.querySelector('.logine1');
//   const logine = document.querySelector('.logine');
//   const close_icon = document.querySelector('.close_icon');

//  // Forgot Password Elements
//   const forgotPasswordLink = document.getElementById('forgotPasswordLink');
//   const forgotPasswordModal = document.getElementById('forgotPasswordModal');
//   const closeForgotModal = document.getElementById('closeForgotModal');
//   const sendResetLink = document.getElementById('sendResetLink');
//   const resetEmail = document.getElementById('resetEmail');
//   const resetMessage = document.getElementById('resetMessage');








//   // --- UI Toggle Logic ---
//   if (registerSwitchLink) {
//     registerSwitchLink.addEventListener('click', (event) => {
//       event.preventDefault(); // Prevent default link behavior
//       formWrapper && formWrapper.classList.add('active'); // Shows registration form
//     });
//   }

//   if (loginSwitchLink) {
//     loginSwitchLink.addEventListener('click', (event) => {
//       event.preventDefault(); // Prevent default link behavior
//       formWrapper && formWrapper.classList.remove('active'); // Shows login form
//     });
//   }

//   if (loginLink) {
//     loginLink.addEventListener('click', () => {
//       formWrapper && formWrapper.classList.add('active_logine'); // Opens the main login/register modal
//     });
//   }

//   if (closeIcon) {
//     closeIcon.addEventListener('click', () => {
//       formWrapper && formWrapper.classList.remove('active_logine'); // Closes the modal
//       formWrapper && formWrapper.classList.remove('active'); // Also ensure it defaults to login view
//     });
//   }

  // --- Firebase Login Logic ---
//   const submitLoginBtn = document.getElementById('submitLogin');
//   if (submitLoginBtn) {
//     submitLoginBtn.addEventListener('click', async (event) => {
//       event.preventDefault(); // Prevent default form submission

//       const emailInput = document.getElementById('loginEmail');
//       const passwordInput = document.getElementById('loginPassword');

//       const email = emailInput?.value.trim();
//       const password = passwordInput?.value;

//       if (!email || !password) {
//         alert('Please enter both email and password for login.');
//         return;
//       }

//       try {
//         const userCredential = await signInWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;
//         alert('Login successful! Welcome, ' + (user.displayName || user.email));
//         // Clear inputs after successful login
//         emailInput.value = '';
//         passwordInput.value = '';
//         // Redirect to homepage
//         window.location.href = '../home-page-2/firstpage.html';//to give address of next page
//       } catch (error) {
//         let errorMessage = 'Login failed. Please check your credentials.';
//         // Provide more specific feedback based on Firebase error codes
//         switch (error.code) {
//           case 'auth/user-not-found':
//           case 'auth/wrong-password':
//             errorMessage = 'Incorrect email or password.';
//             break;
            
//           case 'auth/invalid-email':
//             errorMessage = 'The email address is not valid.';
//             break;
//           case 'auth/too-many-requests':
//             errorMessage = 'Too many failed login attempts. Please try again later.';
//             break;
//           default:
//             console.error("Login error:", error.code, error.message);
//             break;
//         }
//         alert(errorMessage);
//       }
//     });
//   }

//   // --- Firebase Registration Logic ---
//   const submitRegisterBtn = document.getElementById('submitRegister');
//   if (submitRegisterBtn) {
//     submitRegisterBtn.addEventListener('click', async (event) => {
//       event.preventDefault(); // Prevent default form submission

//       const usernameInput = document.getElementById('registerUsername');
//       const emailInput = document.getElementById('registerEmail');
//       const passwordInput = document.getElementById('registerPassword');

//       const username = usernameInput?.value.trim();
//       const email = emailInput?.value.trim();
//       const password = passwordInput?.value;

//       if (!username || !email || !password) {
//         alert('Please fill in all registration fields: Username, Email, and Password.');
//         return;
//       }

//       if (password.length < 6) { // Firebase requires at least 6 characters for password
//         alert('Password should be at least 6 characters long.');
//         return;
//       }

//       try {
//         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;

//         // After creating the user, update their profile with the provided username
//         await updateProfile(user, {
//           displayName: username,
//         });

//         alert('Registration successful! Welcome, ' + username + '. You can now log in.');
//         // Clear registration fields
//         usernameInput.value = '';
//         emailInput.value = '';
//         passwordInput.value = '';
//         // Switch back to login form after successful registration
//         formWrapper && formWrapper.classList.remove('active');

//       } catch (error) {
//         let errorMessage = 'Registration failed.';
//         switch (error.code) {
//           case 'auth/email-already-in-use':
//             errorMessage = 'This email address is already registered.';
//             break;
//           case 'auth/invalid-email':
//             errorMessage = 'The email address is not valid.';
//             break;
//           case 'auth/weak-password':
//             errorMessage = 'The password is too weak (should be at least 6 characters).';
//             break;
//           default:
//             console.error("Registration error:", error.code, error.message);
//             break;
//         }
//         alert(errorMessage);
//       }
//     });
//   }
// });





// const reset = document.getElementById("reset");
// reset.addEventListener("click", function(event){
// event.preventDefault();
// const email = document.getElementById("Email").value;
// sendPasswordResetEmail(auth, email)
//   .then(() => {
//     // Password reset email sent!
//     // ..

//     alert('Password reset email sent to ' + email);
//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     // ..
//     alert(errorMessage)
//   });

// } 





// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
// import {
//   getAuth,
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   sendPasswordResetEmail,
//   updateProfile
// } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
//   authDomain: "gameplay-website.firebaseapp.com",
//   projectId: "gameplay-website",
//   storageBucket: "gameplay-website.firebasestorage.app",
//   messagingSenderId: "55160091818",
//   appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
//   measurementId: "G-PBHDE9FM95"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const auth = getAuth(app);

// document.addEventListener('DOMContentLoaded', () => {
//   // UI elements (try several selector variants to match your HTML)
//   const formWrapper = document.querySelector('.form');
//   const openRegister = document.querySelector('.openRegister') || document.querySelector('.register');
//   const openLogin = document.querySelector('.openLogin') || document.querySelector('.logine1');
//   const loginBtn = document.querySelector('.logine');
//   const closeIcon = document.querySelector('.close_icon');

//   // Login form elements
//   const loginEmail = document.getElementById('loginEmail') || document.getElementById('email') || null;
//   const loginPassword = document.getElementById('loginPassword') || document.getElementById('password') || null;
//   const submitLogin = document.getElementById('submitLogin') || document.getElementById('submit');

//   // Register form elements
//   const registerUsername = document.getElementById('registerUsername') || document.getElementById('username') || null;
//   const registerEmail = document.getElementById('registerEmail') || document.getElementById('emailRegister') || null;
//   const registerPassword = document.getElementById('registerPassword') || document.getElementById('passwordRegister') || null;
//   const submitRegister = document.getElementById('submitRegister') || null;

//   // Forgot password modal elements
//   const forgotPasswordLink = document.getElementById('forgotPasswordLink') || document.querySelector('.forgot-password-link');
//   const forgotPasswordModal = document.getElementById('forgotPasswordModal') || document.querySelector('.forgot-password-modal');
//   const closeForgotModal = document.getElementById('closeForgotModal') || (forgotPasswordModal && forgotPasswordModal.querySelector('.close-modal'));
//   const resetEmail = document.getElementById('resetEmail') || null;
//   const sendResetLink = document.getElementById('sendResetLink') || null;
//   const resetMessage = document.getElementById('resetMessage') || null;

//   // Helpers
//   const safeAdd = (el, evt, fn) => { if (el) el.addEventListener(evt, fn); };
//   const showElement = (el) => { if (el) el.classList.add('show'); };
//   const hideElement = (el) => { if (el) el.classList.remove('show'); };

//   // Toggle UI for login/register modal
//   safeAdd(openRegister, 'click', (e) => { e.preventDefault(); formWrapper && formWrapper.classList.add('active'); });
//   safeAdd(openLogin, 'click', (e) => { e.preventDefault(); formWrapper && formWrapper.classList.remove('active'); });
//   safeAdd(loginBtn, 'click', () => { formWrapper && formWrapper.classList.add('active_logine'); });
//   safeAdd(closeIcon, 'click', () => { formWrapper && formWrapper.classList.remove('active_logine'); formWrapper && formWrapper.classList.remove('active'); });

//   // LOGIN
//   safeAdd(submitLogin, 'click', async (e) => {
//     e.preventDefault();
//     const email = loginEmail?.value?.trim() || '';
//     const password = loginPassword?.value || '';

//     if (!email || !password) {
//       alert('Please enter email and password.');
//       return;
//     }

//     try {
//       const credential = await signInWithEmailAndPassword(auth, email, password);
//       alert('Login successful! Welcome ' + (credential.user.displayName || credential.user.email));
//       // clear inputs
//       if (loginEmail) loginEmail.value = '';
//       if (loginPassword) loginPassword.value = '';
//       // redirect to homepage (adjust path as needed)
//       window.location.href = '../home-page-2/firstpage.html';
//     } catch (err) {
//       console.error('Login error:', err.code, err.message);
//       let message = 'Login failed. Check credentials.';
//       if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') message = 'Incorrect email or password.';
//       if (err.code === 'auth/invalid-email') message = 'Invalid email address.';
//       alert(message);
//     }
//   });

//   // REGISTER
//   safeAdd(submitRegister, 'click', async (e) => {
//     e.preventDefault();
//     const username = registerUsername?.value?.trim() || '';
//     const email = registerEmail?.value?.trim() || '';
//     const password = registerPassword?.value || '';

//     if (!username || !email || !password) {
//       alert('Please fill username, email and password.');
//       return;
//     }
//     if (password.length < 6) {
//       alert('Password must be at least 6 characters.');
//       return;
//     }

//     try {
//       const credential = await createUserWithEmailAndPassword(auth, email, password);
//       // update display name
//       await updateProfile(credential.user, { displayName: username }).catch(()=>{ /* non-fatal */ });
//       alert('Registration successful. Please login.');
//       // clear fields and switch to login view
//       if (registerUsername) registerUsername.value = '';
//       if (registerEmail) registerEmail.value = '';
//       if (registerPassword) registerPassword.value = '';
//       formWrapper && formWrapper.classList.remove('active');
//     } catch (err) {
//       console.error('Registration error:', err.code, err.message);
//       let message = 'Registration failed.';
//       if (err.code === 'auth/email-already-in-use') message = 'Email already in use.';
//       if (err.code === 'auth/invalid-email') message = 'Invalid email address.';
//       if (err.code === 'auth/weak-password') message = 'Weak password (min 6 chars).';
//       alert(message);
//     }
//   });

//   // FORGOT PASSWORD - open modal
//   safeAdd(forgotPasswordLink, 'click', (e) => {
//     e.preventDefault();
//     if (!forgotPasswordModal) { alert('Forgot password UI not found.'); return; }
//     showElement(forgotPasswordModal);
//     if (resetMessage) { resetMessage.style.display = 'none'; resetMessage.textContent = ''; }
//   });

//   // close forgot modal
//   safeAdd(closeForgotModal, 'click', () => {
//     hideElement(forgotPasswordModal);
//     if (resetEmail) resetEmail.value = '';
//     if (resetMessage) { resetMessage.style.display = 'none'; resetMessage.textContent = ''; }
//   });

//   // click outside modal to close
//   if (forgotPasswordModal) {
//     forgotPasswordModal.addEventListener('click', (ev) => {
//       if (ev.target === forgotPasswordModal) {
//         hideElement(forgotPasswordModal);
//       }
//     });
//   }

//   // send reset link
//   safeAdd(sendResetLink, 'click', async (e) => {
//     e.preventDefault();
//     const email = resetEmail?.value?.trim() || '';
//     if (!email) {
//       alert('Enter your email to receive reset link.');
//       return;
//     }

//     try {
//       await sendPasswordResetEmail(auth, email);
//       if (resetMessage) {
//         resetMessage.style.display = 'block';
//         resetMessage.textContent = 'Password reset email sent. Check your inbox.';
//       } else {
//         alert('Password reset email sent. Check your inbox.');
//       }
//       // auto close after short delay
//       setTimeout(() => {
//         hideElement(forgotPasswordModal);
//         if (resetEmail) resetEmail.value = '';
//         if (resetMessage) { resetMessage.style.display = 'none'; resetMessage.textContent = ''; }
//       }, 2500);
//     } catch (err) {
//       console.error('Reset error:', err.code, err.message);
//       let message = 'Could not send reset email.';
//       if (err.code === 'auth/user-not-found') message = 'No account found with this email.';
//       if (err.code === 'auth/invalid-email') message = 'Invalid email address.';
//       alert(message);
//     }
//   });

//   // Debug warnings for missing important elements
//   if (!submitLogin) console.warn('Login submit button not found (#submitLogin or #submit).');
//   if (!submitRegister) console.warn('Register submit button not found (#submitRegister).');
//   if (!forgotPasswordLink) console.info('Forgot password link not found (#forgotPasswordLink) — feature optional.');
// });




// ...existing code...
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
  authDomain: "gameplay-website.firebaseapp.com",
  projectId: "gameplay-website",
  storageBucket: "gameplay-website.firebasestorage.app",
  messagingSenderId: "55160091818",
  appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
  measurementId: "G-PBHDE9FM95"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', () => {
  // UI elements (match ids/classes in your index.html)
  const formWrapper = document.querySelector('.form');
  const openRegister = document.querySelector('.register');
  const openLogin = document.querySelector('.logine1');
  const loginBtn = document.querySelector('.logine');
  const closeIcon = document.querySelector('.close_icon');

  // login/register fields/buttons
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const submitLogin = document.getElementById('submitLogin');

  const registerUsername = document.getElementById('registerUsername');
  const registerEmail = document.getElementById('registerEmail');
  const registerPassword = document.getElementById('registerPassword');
  const submitRegister = document.getElementById('submitRegister');

  // forgot-password UI (IDs from your HTML)
  const forgotLink = document.getElementById('reset') || document.getElementById('forgotPasswordLink');
  const forgotModal = document.getElementById('forgotPasswordModal');
  const closeForgotModal = document.getElementById('closeForgotModal');
  const resetEmail = document.getElementById('resetEmail');
  const sendResetLink = document.getElementById('sendResetLink');
  const resetMessage = document.getElementById('resetMessage');

  const safeAdd = (el, evt, fn) => { if (el) el.addEventListener(evt, fn); };
  const show = el => el && el.classList.add('show');
  const hide = el => el && el.classList.remove('show');

  // basic UI toggles
  safeAdd(openRegister, 'click', (e) => { e.preventDefault(); formWrapper && formWrapper.classList.add('active'); });
  safeAdd(openLogin, 'click', (e) => { e.preventDefault(); formWrapper && formWrapper.classList.remove('active'); });
  safeAdd(loginBtn, 'click', () => formWrapper && formWrapper.classList.add('active_logine'));
  safeAdd(closeIcon, 'click', () => {
    formWrapper && formWrapper.classList.remove('active_logine');
    formWrapper && formWrapper.classList.remove('active');
  });

  // LOGIN
  safeAdd(submitLogin, 'click', async (ev) => {
    ev.preventDefault();
    const email = loginEmail?.value?.trim() || '';
    const pwd = loginPassword?.value || '';
    if (!email || !pwd) { alert('Enter email and password'); return; }
    try {
      await signInWithEmailAndPassword(auth, email, pwd);
      // success: redirect or update UI
      window.location.href = '../home-page-2/firstpage.html';
    } catch (err) {
      console.error(err);
      alert(err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' ? 'Incorrect credentials' : err.message);
    }
  });

  // REGISTER
  safeAdd(submitRegister, 'click', async (ev) => {
    ev.preventDefault();
    const name = registerUsername?.value?.trim() || '';
    const email = registerEmail?.value?.trim() || '';
    const pwd = registerPassword?.value || '';
    if (!name || !email || !pwd) { alert('Fill all fields'); return; }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pwd);
      await updateProfile(cred.user, { displayName: name }).catch(()=>{});
      alert('Registration successful. Please login.');
      formWrapper && formWrapper.classList.remove('active');
    } catch (err) {
      console.error(err);
      alert(err.code === 'auth/email-already-in-use' ? 'Email already used' : err.message);
    }
  });

  // FORGOT PASSWORD: open modal
  safeAdd(forgotLink, 'click', (e) => {
    e.preventDefault();
    if (!forgotModal) { alert('Reset UI not found'); return; }
    show(forgotModal);
    if (resetMessage) { resetMessage.style.display = 'none'; resetMessage.textContent = ''; }
  });

  // close modal
  safeAdd(closeForgotModal, 'click', () => {
    hide(forgotModal);
    if (resetEmail) resetEmail.value = '';
    if (resetMessage) { resetMessage.style.display = 'none'; resetMessage.textContent = ''; }
  });

  // click outside modal to close
  if (forgotModal) {
    forgotModal.addEventListener('click', (ev) => {
      if (ev.target === forgotModal) hide(forgotModal);
    });
  }

  // send reset link using Firebase
  safeAdd(sendResetLink, 'click', async (ev) => {
    ev.preventDefault();
    const email = resetEmail?.value?.trim() || '';
    if (!email) { alert('Enter your email'); return; }
    try {
      await sendPasswordResetEmail(auth, email);
      if (resetMessage) {
        resetMessage.style.display = 'block';
        resetMessage.textContent = 'Password reset email sent. Check your inbox.';
      } else {
        alert('Password reset email sent.');
      }
      setTimeout(() => { hide(forgotModal); if (resetEmail) resetEmail.value = ''; }, 2000);
    } catch (err) {
      console.error(err);
      alert(err.code === 'auth/user-not-found' ? 'No account with this email' : err.message);
    }
  });

  // helpful console hints
  if (!forgotLink) console.warn('Forgot link (#reset) not found.');
  if (!forgotModal) console.warn('Forgot modal (#forgotPasswordModal) not found.');
  if (!sendResetLink) console.warn('Send reset button (#sendResetLink) not found.');
});
// ...existing code...