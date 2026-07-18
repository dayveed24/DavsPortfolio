// ============================================================
// contact.js — Contact form validation
// Checks: no empty fields, valid email format, digits-only phone
// ============================================================

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return; // guard: only runs on contact.html

  var statusBox = document.getElementById('form-status');

  var fields = {
    name: {
      input: document.getElementById('name'),
      row: document.getElementById('row-name'),
      error: document.getElementById('error-name')
    },
    email: {
      input: document.getElementById('email'),
      row: document.getElementById('row-email'),
      error: document.getElementById('error-email')
    },
    phone: {
      input: document.getElementById('phone'),
      row: document.getElementById('row-phone'),
      error: document.getElementById('error-phone')
    },
    message: {
      input: document.getElementById('message'),
      row: document.getElementById('row-message'),
      error: document.getElementById('error-message')
    }
  };

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_DIGITS_PATTERN = /^\d+$/;

  function setError(fieldKey, message) {
    var field = fields[fieldKey];
    field.row.classList.add('has-error');
    field.error.textContent = message;
  }

  function clearError(fieldKey) {
    var field = fields[fieldKey];
    field.row.classList.remove('has-error');
    field.error.textContent = '';
  }

  function validateName() {
    var value = fields.name.input.value.trim();
    if (value === '') {
      setError('name', 'Please enter your name.');
      return false;
    }
    clearError('name');
    return true;
  }

  function validateEmail() {
    var value = fields.email.input.value.trim();
    if (value === '') {
      setError('email', 'Please enter your email address.');
      return false;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError('email', 'Please enter a valid email address (e.g. name@example.com).');
      return false;
    }
    clearError('email');
    return true;
  }

  function validatePhone() {
    var raw = fields.phone.input.value.trim();
    if (raw === '') {
      setError('phone', 'Please enter your phone number.');
      return false;
    }
    // Allow the user to type spaces/dashes, but the underlying digits must be numeric only.
    var digitsOnly = raw.replace(/[\s-]/g, '');
    if (!PHONE_DIGITS_PATTERN.test(digitsOnly)) {
      setError('phone', 'Phone number should contain digits only (e.g. 08012345678).');
      return false;
    }
    if (digitsOnly.length < 7) {
      setError('phone', 'That phone number looks too short.');
      return false;
    }
    clearError('phone');
    return true;
  }

  function validateMessage() {
    var value = fields.message.input.value.trim();
    if (value === '') {
      setError('message', 'Please write a short message.');
      return false;
    }
    clearError('message');
    return true;
  }

  function showStatus(type, text) {
    statusBox.textContent = text;
    statusBox.className = 'form-status ' + type;
  }

  function hideStatus() {
    statusBox.textContent = '';
    statusBox.className = 'form-status';
  }

  // Validate a field as soon as the user leaves it (better UX than only on submit)
  fields.name.input.addEventListener('blur', validateName);
  fields.email.input.addEventListener('blur', validateEmail);
  fields.phone.input.addEventListener('blur', validatePhone);
  fields.message.input.addEventListener('blur', validateMessage);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hideStatus();

    var validators = [validateName, validateEmail, validatePhone, validateMessage];
    var results = validators.map(function (fn) { return fn(); });
    var allValid = results.every(Boolean);

    if (!allValid) {
      showStatus('error', 'Please fix the highlighted fields before sending.');
      var firstInvalidKey = Object.keys(fields).find(function (key) {
        return fields[key].row.classList.contains('has-error');
      });
      if (firstInvalidKey) fields[firstInvalidKey].input.focus();
      return;
    }

    // No backend is wired up for this static site, so we simulate a successful send.
    // To connect a real backend, replace this block with a fetch() call to your API
    // or a service like Formspree.
    showStatus('success', 'Thanks, ' + fields.name.input.value.trim().split(' ')[0] + '! Your message has been sent.');
    form.reset();
    Object.keys(fields).forEach(clearError);
  });

})();
