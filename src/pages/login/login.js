/**
 * Login Page JavaScript
 * Handles authentication with Firebase
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhwGm-pXpE6BQwIov2A36gCLzr9IL490Q",
  authDomain: "gameplay-website.firebaseapp.com",
  projectId: "gameplay-website",
  storageBucket: "gameplay-website.firebasestorage.app",
  messagingSenderId: "55160091818",
  appId: "1:55160091818:web:cadea0237a86ffbc1fccd3",
  measurementId: "G-PBHDE9FM95"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);
const auth = getAuth(app);

// Helper function to safely add event listeners
const safeAdd = (el, evt, fn) => {
  if (el) el.addEventListener(evt, fn);
};

// Helper functions for modal visibility
const showModal = (el) => el && el.classList.add('show');
const hideModal = (el) => el && el.classList.remove('show');

document.addEventListener('DOMContentLoaded', () => {
  // UI Elements
  const formWrapper = document.querySelector('.form');
  const openRegister = document.querySelector('.register');
  const openLogin = document.querySelector('.logine1');
  const loginBtn = document.querySelector('.logine');
  const closeIcon = document.querySelector('.close_icon');

  // Login form elements
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const submitLogin = document.getElementById('submitLogin');

  // Register form elements
  const registerUsername = document.getElementById('registerUsername');
  const registerEmail = document.getElementById('registerEmail');
  const registerPassword = document.getElementById('registerPassword');
  const submitRegister = document.getElementById('submitRegister');

  // Forgot password elements
  const forgotLink = document.getElementById('reset');
  const forgotModal = document.getElementById('forgotPasswordModal');
  const closeForgotModal = document.getElementById('closeForgotModal');
  const resetEmail = document.getElementById('resetEmail');
  const sendResetLink = document.getElementById('sendResetLink');
  const resetMessage = document.getElementById('resetMessage');

  // ========== UI Toggle Events ==========
  
  // Open register form
  safeAdd(openRegister, 'click', (e) => {
    e.preventDefault();
    formWrapper && formWrapper.classList.add('active');
  });

  // Switch to login form
  safeAdd(openLogin, 'click', (e) => {
    e.preventDefault();
    formWrapper && formWrapper.classList.remove('active');
  });

  // Open login modal
  safeAdd(loginBtn, 'click', () => {
    formWrapper && formWrapper.classList.add('active_logine');
  });

  // Close modal
  safeAdd(closeIcon, 'click', () => {
    formWrapper && formWrapper.classList.remove('active_logine');
    formWrapper && formWrapper.classList.remove('active');
  });

  // ========== LOGIN ==========
  
  safeAdd(submitLogin, 'click', async (ev) => {
    ev.preventDefault();
    const email = loginEmail?.value?.trim() || '';
    const password = loginPassword?.value || '';

    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Clear inputs
      if (loginEmail) loginEmail.value = '';
      if (loginPassword) loginPassword.value = '';
      
      // Redirect to home page (updated path)
      window.location.href = '../home/index.html';
      
    } catch (err) {
      console.error('Login error:', err);
      let message = 'Login failed. Please check your credentials.';
      
      switch (err.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          message = 'Incorrect email or password.';
          break;
        case 'auth/invalid-email':
          message = 'The email address is not valid.';
          break;
        case 'auth/too-many-requests':
          message = 'Too many failed attempts. Please try again later.';
          break;
      }
      
      alert(message);
    }
  });

  // ========== REGISTRATION ==========
  
  safeAdd(submitRegister, 'click', async (ev) => {
    ev.preventDefault();
    const username = registerUsername?.value?.trim() || '';
    const email = registerEmail?.value?.trim() || '';
    const password = registerPassword?.value || '';

    if (!username || !email || !password) {
      alert('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      await updateProfile(userCredential.user, { displayName: username }).catch(() => {});
      
      alert('Registration successful! Please login.');
      
      // Clear fields
      if (registerUsername) registerUsername.value = '';
      if (registerEmail) registerEmail.value = '';
      if (registerPassword) registerPassword.value = '';
      
      // Switch to login view
      formWrapper && formWrapper.classList.remove('active');
      
    } catch (err) {
      console.error('Registration error:', err);
      let message = 'Registration failed.';
      
      switch (err.code) {
        case 'auth/email-already-in-use':
          message = 'This email is already registered.';
          break;
        case 'auth/invalid-email':
          message = 'The email address is not valid.';
          break;
        case 'auth/weak-password':
          message = 'Password is too weak (minimum 6 characters).';
          break;
      }
      
      alert(message);
    }
  });

  // ========== FORGOT PASSWORD ==========
  
  // Open forgot password modal
  safeAdd(forgotLink, 'click', (e) => {
    e.preventDefault();
    if (!forgotModal) {
      alert('Reset password feature not available');
      return;
    }
    showModal(forgotModal);
    if (resetMessage) {
      resetMessage.style.display = 'none';
      resetMessage.textContent = '';
    }
  });

  // Close forgot password modal
  safeAdd(closeForgotModal, 'click', () => {
    hideModal(forgotModal);
    if (resetEmail) resetEmail.value = '';
    if (resetMessage) {
      resetMessage.style.display = 'none';
      resetMessage.textContent = '';
    }
  });

  // Click outside modal to close
  if (forgotModal) {
    forgotModal.addEventListener('click', (ev) => {
      if (ev.target === forgotModal) {
        hideModal(forgotModal);
      }
    });
  }

  // Send password reset email
  safeAdd(sendResetLink, 'click', async (ev) => {
    ev.preventDefault();
    const email = resetEmail?.value?.trim() || '';
    
    if (!email) {
      alert('Please enter your email address');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      
      if (resetMessage) {
        resetMessage.style.display = 'block';
        resetMessage.style.color = 'var(--color-success)';
        resetMessage.textContent = 'Password reset email sent! Check your inbox.';
      } else {
        alert('Password reset email sent!');
      }
      
      // Auto close after delay
      setTimeout(() => {
        hideModal(forgotModal);
        if (resetEmail) resetEmail.value = '';
        if (resetMessage) {
          resetMessage.style.display = 'none';
          resetMessage.textContent = '';
        }
      }, 2500);
      
    } catch (err) {
      console.error('Reset error:', err);
      let message = 'Could not send reset email.';
      
      if (err.code === 'auth/user-not-found') {
        message = 'No account found with this email.';
      } else if (err.code === 'auth/invalid-email') {
        message = 'Invalid email address.';
      }
      
      alert(message);
    }
  });

  // Console hints for debugging
  console.log('Login page initialized');
});
