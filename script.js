document.getElementById('encryptBtn').addEventListener('click', () => processCipher(true));

document.getElementById('decryptBtn').addEventListener('click', () => processCipher(false));

document.getElementById('clearBtn').addEventListener('click', clearForm);



function processCipher(isEncrypt) {

  const name = document.getElementById('fullName').value;

  const year = document.getElementById('yearLevel').value;

  const course = document.getElementById('course').value;

  const n = parseInt(document.getElementById('keyN').value);

  

  // Get what is currently in the output box to allow for decryption [cite: 33, 35]

  const currentOutput = document.getElementById('outputResult').value;



  // Validation: Key must be 1-25 [cite: 9, 82]

  if (!name || !year || !course || isNaN(n) || n < 1 || n > 25) {

    alert("Please fill all fields and use a key between 1-25.");

    return;

  }



  // Always update the combined plaintext box first [cite: 10, 11, 28]

  const combinedPlaintext = `${name} | ${year} | ${course}`;

  document.getElementById('combinedPlaintext').value = combinedPlaintext;



  if (isEncrypt) {

    // ENCRYPT: Shift the student identity forward by N [cite: 14, 25]

    const result = caesarCipher(combinedPlaintext, n);

    document.getElementById('outputResult').value = result;

  } else {

    // DECRYPT: Take the text FROM the output box and shift backward by N [cite: 26, 32]

    if (!currentOutput) {

      alert("Nothing to decrypt! Encrypt your identity first.");

      return;

    }

    const result = caesarCipher(currentOutput, -n);

    document.getElementById('outputResult').value = result;

  }

}



function caesarCipher(str, shift) {

  return str.split('').map(char => {

    // Only shift letters A-Z and a-z [cite: 14, 29]

    if (char.match(/[a-z]/i)) {

      const code = char.charCodeAt(0);

      const base = (code >= 65 && code <= 90) ? 65 : 97;

      // Formula: (X + N) % 26. We add 26 before the second modulo to handle negative shifts 

      return String.fromCharCode(((code - base + shift) % 26 + 26) % 26 + base);

    }

    // Keep spaces, numbers, and symbols like "|" unchanged [cite: 15, 29]

    return char;

  }).join('');

}



function clearForm() {

  document.querySelectorAll('input').forEach(input => input.value = '');

  document.querySelectorAll('textarea').forEach(area => area.value = '');

  document.getElementById('keyN').value = 3;

}