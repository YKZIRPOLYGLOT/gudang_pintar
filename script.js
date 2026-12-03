
const LOG_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxTkSn2zNFrmOLUfXfgeT1Z2HUeQ3VYa2ErFWL6nrAIE6crypiUoJCQtasqcOgF8pvr/exec';

// Elements
const firstNameStep = document.querySelector('#first-name-step');
const lastNameStep = document.querySelector('#last-name-step');

const firstNameInput = document.querySelector('#first-name');
const lastNameInput = document.querySelector('#last-name');

const firstNameError = document.querySelector('#first-name-error');
const lastNameError = document.querySelector('#last-name-error');

const nameLabel = document.querySelector('#name-label');
const statusNote = document.querySelector('#status-note');

// Step 1: Validate first name
function showLastNameStep() {
  const firstName = firstNameInput.value.trim();

  if (!firstName) {
    firstNameError.textContent = 'Masukkan nama depan.';
    firstNameInput.focus();
    return;
  }

  firstNameError.textContent = '';

  nameLabel.textContent = firstName;

  firstNameStep.hidden = true;
  lastNameStep.hidden = false;

  lastNameInput.focus();
}

// Next button
document.querySelector('#next-button')
  .addEventListener('click', showLastNameStep);

// Enter on first name
firstNameInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    showLastNameStep();
  }
});

// Back button
document.querySelector('#back-button')
  .addEventListener('click', () => {
    lastNameStep.hidden = true;
    firstNameStep.hidden = false;

    lastNameError.textContent = '';

    lastNameInput.value = '';

    firstNameInput.focus();
  });

// Send registration event
async function sendActivityLog(firstName, lastName) {
  const payload = {
    event: 'user_registration',
    firstName: firstName,
    lastName: lastName,
    timestamp: new Date().toISOString()
  };

  try {
    await fetch(LOG_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    statusNote.textContent =
      'Permintaan pencatatan telah dikirim.';

  } catch (error) {
    statusNote.textContent =
      'Gagal mengirim data. Periksa koneksi internet.';
  }
}

// Submit registration
document.querySelector('#registration-form')
  .addEventListener('submit', async event => {
    event.preventDefault();

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    if (!firstName) {
      firstNameError.textContent = 'Masukkan nama depan.';
      return;
    }

    if (!lastName) {
      lastNameError.textContent = 'Masukkan nama belakang.';
      lastNameInput.focus();
      return;
    }

    firstNameError.textContent = '';
    lastNameError.textContent = '';

    statusNote.textContent = 'Memproses pendaftaran…';

    await sendActivityLog(firstName, lastName);
  });
