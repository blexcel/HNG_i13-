// script.js
document.addEventListener('DOMContentLoaded', () => {
  const timeEl = document.querySelector('[data-testid="test-user-time"]');
  const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');
  const avatarUpload = document.querySelector('[data-testid="test-avatar-upload"]');
  const avatarUrlInput = document.querySelector('[data-testid="test-avatar-url-input"]');
  const avatarUrlApply = document.querySelector('[data-testid="test-avatar-url-apply"]');
  const bioEl = document.querySelector('[data-testid="test-user-bio"]');
  const bioToggle = document.querySelector('[data-testid="test-bio-toggle"]');

  // 1) Render current time in ms immediately (so test sees Date.now())
  function renderTimeNow() {
    // set text to the current milliseconds, exactly Date.now()
    timeEl.textContent = Date.now().toString();
  }
  renderTimeNow();

  // Optional: update every 1000ms so page shows current time
  setInterval(renderTimeNow, 1000);

  // 2) Avatar: upload -> use FileReader to convert to data URL (a URL)
  if (avatarUpload) {
    avatarUpload.addEventListener('change', (evt) => {
      const file = evt.target.files && evt.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        avatarImg.src = e.target.result; // data URL
        avatarImg.alt = `Profile photo of ${document.querySelector('[data-testid="test-user-name"]').textContent}`;
      };
      reader.readAsDataURL(file);
    });
  }

  // 3) Avatar: apply an entered URL
  if (avatarUrlApply) {
    avatarUrlApply.addEventListener('click', () => {
      const url = avatarUrlInput.value.trim();
      if (!url) return;
      avatarImg.src = url;
      avatarImg.alt = `Profile photo of ${document.querySelector('[data-testid="test-user-name"]').textContent}`;
    });

    // allow Enter key in the URL input to apply URL (keyboard-friendly)
    avatarUrlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        avatarUrlApply.click();
      }
    });
  }

  // 4) Bio read-more toggle: accessible; use aria-expanded
  if (bioToggle && bioEl) {
    bioToggle.addEventListener('click', () => {
      const expanded = bioToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        // collapse
        bioEl.style.display = '-webkit-box';
        bioEl.style.overflow = 'hidden';
        bioToggle.textContent = 'Read more';
        bioToggle.setAttribute('aria-expanded', 'false');
      } else {
        // expand
        bioEl.style.display = 'block';
        bioEl.style.overflow = 'visible';
        bioToggle.textContent = 'Show less';
        bioToggle.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // 5) Ensure links open in a new tab w/ noopener noreferrer (they already do in HTML).
});
