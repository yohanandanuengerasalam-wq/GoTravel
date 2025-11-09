// =========================================
// GoTravel Earth Edition – Script
// =========================================
document.addEventListener('DOMContentLoaded', function () {

  // Footer year auto-update
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Toggle password visibility
  const toggle = document.getElementById('togglePwd');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const pwd = document.getElementById('password');
      const icon = toggle.querySelector('i');
      if (!pwd) return;
      if (pwd.type === 'password') {
        pwd.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
      } else {
        pwd.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
      }
    });
  }

  // Login validation
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const user = document.getElementById('username');
      const pwd = document.getElementById('password');
      let valid = true;

      if (!user.value.trim()) {
        user.classList.add('is-invalid');
        valid = false;
      } else user.classList.remove('is-invalid');

      if (!pwd.value || pwd.value.length < 6) {
        pwd.classList.add('is-invalid');
        valid = false;
      } else pwd.classList.remove('is-invalid');

      if (!valid) return;

      const modal = new bootstrap.Modal(document.getElementById('loginSuccessModal'));
      modal.show();
      setTimeout(() => {
        modal.hide();
        window.location.href = 'home.html';
      }, 900);
    });
  }

  // Booking form logic
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const fullName = document.getElementById('fullName');
      const destination = document.getElementById('destination');
      const travellers = document.getElementById('travellers');
      const depart = document.getElementById('departDate');
      const ret = document.getElementById('returnDate');
      const notes = document.getElementById('notes');
      [fullName, destination, travellers, depart, ret].forEach(el => el.classList.remove('is-invalid'));

      let ok = true;

      if (!fullName.value.trim()) { fullName.classList.add('is-invalid'); ok = false; }
      if (!destination.value) { destination.classList.add('is-invalid'); ok = false; }
      if (!travellers.value || Number(travellers.value) < 1) { travellers.classList.add('is-invalid'); ok = false; }
      if (!depart.value) { depart.classList.add('is-invalid'); ok = false; }
      if (!ret.value) { ret.classList.add('is-invalid'); ok = false; }

      if (depart.value && ret.value) {
        const d1 = new Date(depart.value);
        const d2 = new Date(ret.value);
        if (d2 < d1) {
          ret.classList.add('is-invalid');
          ok = false;
        }
      }

      if (!ok) return;

      // Confirmation summary (modal)
      const summary = `
        <strong>${escapeHtml(fullName.value)}</strong><br>
        Destination: <strong>${escapeHtml(destination.value)}</strong><br>
        Travelers: <strong>${escapeHtml(travellers.value)}</strong><br>
        ${escapeHtml(depart.value)} → ${escapeHtml(ret.value)}<br>
        ${escapeHtml(notes.value || '')}
      `;
      document.getElementById('confirmSummary').innerHTML = summary;

      const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));
      confirmModal.show();

      document.getElementById('finalizeBtn').onclick = function () {
        confirmModal.hide();
        const successModal = new bootstrap.Modal(document.getElementById('bookingSuccess'));
        successModal.show();
        bookingForm.reset();
        setTimeout(() => successModal.hide(), 1500);
      };
    });
  }

  // Escape HTML (safety)
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function (match) {
      return ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;',
        '"': '&quot;', "'": '&#039;'
      })[match];
    });
  }
});
