const readline = require('readline');
const { kalkulator, VALID_OPERATORS } = require('./rumus');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function tanya(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, (jawaban) => resolve(jawaban));
  });
}

function tampilkanMenu() {
  console.log('\n========================================');
  console.log('       MENU KALKULATOR SEDERHANA        ');
  console.log('========================================');
  console.log('Operator tersedia : +  -  *  /');
  console.log('Ketik "exit" kapan saja untuk keluar.');
  console.log('----------------------------------------');
}

async function jalankanMenu() {
  tampilkanMenu();

  while (true) {
    const inputAngka1 = await tanya('Masukkan angka pertama : ');
    if (inputAngka1.trim().toLowerCase() === 'exit') break;

    const inputOperator = await tanya(`Masukkan operator (${VALID_OPERATORS.join(' ')}): `);
    if (inputOperator.trim().toLowerCase() === 'exit') break;

    const inputAngka2 = await tanya('Masukkan angka kedua   : ');
    if (inputAngka2.trim().toLowerCase() === 'exit') break;

    const proses = kalkulator(inputAngka1, inputAngka2, inputOperator);

    if (!proses.ok) {
      console.log(`[PERINGATAN] ${proses.error}`);
    } else {
      console.log(`Hasil: ${Number(inputAngka1)} ${inputOperator.trim()} ${Number(inputAngka2)} = ${proses.hasil}`);
    }

    const lanjut = await tanya('\nHitung lagi? (y/n): ');
    if (lanjut.trim().toLowerCase() !== 'y') {
      break;
    }
    console.log('');
  }

  console.log('\nTerima kasih telah menggunakan Kalkulator Sederhana.');
  rl.close();
}

jalankanMenu();