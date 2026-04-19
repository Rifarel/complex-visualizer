// ambil elemen
const z1Real = document.getElementById("z1-real");
const z1Imag = document.getElementById("z1-imag");
const z2Real = document.getElementById("z2-real");
const z2Imag = document.getElementById("z2-imag");

const z1Display = document.getElementById("z1-display");
const z2Display = document.getElementById("z2-display");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// set ukuran canvas
canvas.width = 500;
canvas.height = 500;

function drawGrid() {
  const step = 25;

  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1;

  for (let x = 0; x <= canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // sumbu utama
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;

  // sumbu X
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  // sumbu Y
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
}

function drawVector(x, y, color) {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  const scale = 20;

  const endX = cx + x * scale;
  const endY = cy - y * scale;

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(endX, endY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();

  // titik ujung
  ctx.beginPath();
  ctx.arc(endX, endY, 5, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

// fungsi format
function formatComplex(re, im) {
  return `${re} + ${im}j`;
}

// update tampilan
function updateDisplay() {
  const z1r = z1Real.value;
  const z1i = z1Imag.value;
  const z2r = z2Real.value;
  const z2i = z2Imag.value;

  z1Display.textContent = formatComplex(z1r, z1i);
  z2Display.textContent = formatComplex(z2r, z2i);
}

// event slider
z1Real.oninput = updateDisplay;
z1Imag.oninput = updateDisplay;
z2Real.oninput = updateDisplay;
z2Imag.oninput = updateDisplay;

// render awal
updateDisplay();
// ambil result
const resultDisplay = document.getElementById("result");

// operasi aktif
let op = "add";

// ambil tombol
const buttons = document.querySelectorAll(".ops-buttons button");

buttons.forEach(btn => {
  btn.onclick = () => {
    op = btn.dataset.op;
    updateAll();
  };
});

// fungsi hitung
function calculate(z1r, z1i, z2r, z2i) {
  z1r = Number(z1r);
  z1i = Number(z1i);
  z2r = Number(z2r);
  z2i = Number(z2i);

  if (op === "add") {
    return { re: z1r + z2r, im: z1i + z2i };
  }

  if (op === "sub") {
    return { re: z1r - z2r, im: z1i - z2i };
  }

  if (op === "mul") {
    return {
      re: z1r * z2r - z1i * z2i,
      im: z1r * z2i + z1i * z2r
    };
  }

  if (op === "div") {
    const denom = z2r*z2r + z2i*z2i;
    if (denom === 0) return { re: 0, im: 0 };

    return {
      re: (z1r*z2r + z1i*z2i) / denom,
      im: (z1i*z2r - z1r*z2i) / denom
    };
  }
}

// update semua
function updateAll() {
    const z1r = Number(z1Real.value);
    const z1i = Number(z1Imag.value);
    const z2r = Number(z2Real.value);
    const z2i = Number(z2Imag.value);

  // update display Z1 & Z2
  z1Display.textContent = formatComplex(z1r, z1i);
  z2Display.textContent = formatComplex(z2r, z2i);

  // hitung hasil
  const res = calculate(z1r, z1i, z2r, z2i);

  // tampilkan hasil
  resultDisplay.textContent = formatComplex(
    res.re.toFixed(2),
    res.im.toFixed(2)
  );

ctx.clearRect(0, 0, canvas.width, canvas.height);

drawGrid();

// gambar Z1 (biru)
drawVector(z1r, z1i, "#38bdf8");

// gambar Z2 (pink)
drawVector(z2r, z2i, "#f472b6");

// gambar hasil (hijau)
drawVector(res.re, res.im, "#4ade80");
}

// ganti semua event ke updateAll
z1Real.oninput = updateAll;
z1Imag.oninput = updateAll;
z2Real.oninput = updateAll;
z2Imag.oninput = updateAll;

// render awal
updateAll();
// gambar ulang canvas

