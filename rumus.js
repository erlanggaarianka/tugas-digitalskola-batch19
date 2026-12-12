const VALID_OPERATORS = ['+', '-', '*', '/'];

/**
 * Menghitung dua angka berdasarkan operator aritmatika.
 * @param {number|string} angkaPertama
 * @param {number|string} angkaKedua
 * @param {string} operator - Salah satu dari '+', '-', '*', '/'
 * @returns {{ ok: boolean, hasil?: number, error?: string }}
 */
function kalkulator(angkaPertama, angkaKedua, operator) {
  const num1 = Number(angkaPertama);
  const num2 = Number(angkaKedua);
  const op = typeof operator === 'string' ? operator.trim() : '';

  if (Number.isNaN(num1) || Number.isNaN(num2) || !Number.isFinite(num1) || !Number.isFinite(num2)) {
    return {
      ok: false,
      error: 'Input angka tidak valid. Pastikan kedua nilai berupa angka yang benar.'
    };
  }

  if (!VALID_OPERATORS.includes(op)) {
    return {
      ok: false,
      error: `Operator "${op}" tidak didukung. Gunakan salah satu dari: ${VALID_OPERATORS.join(', ')}.`
    };
  }

  let hasil;

  switch (op) {
    case '+':
      hasil = num1 + num2;
      break;
    case '-':
      hasil = num1 - num2;
      break;
    case '*':
      hasil = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        return {
          ok: false,
          error: 'Pembagian dengan nol (0) tidak diperbolehkan.'
        };
      }
      hasil = num1 / num2;
      break;
    default:
      return {
        ok: false,
        error: 'Operator tidak dikenali.'
      };
  }

  return { ok: true, hasil };
}

module.exports = {
  kalkulator,
  VALID_OPERATORS
};