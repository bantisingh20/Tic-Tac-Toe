let p = document.getElementById('print');
let colr = "rgba(31, 31, 40, 0.911)";
let bg = "rgba(59, 59, 70, 0.911)";
const reset = async () => {
  try {
    location.reload();
    a1 = a2 = a3 = a4 = a6 = a5 = a7 = a8 = a9 = ' ';
  } catch (error) {
    console.log(error);
  }
}



function my() {
  let a1, a2, a3, a4, a5, a6, a7, a8, a9;
  a1 = document.getElementById("a1").value;
  a2 = document.getElementById("a2").value;
  a3 = document.getElementById("a3").value;
  a4 = document.getElementById("a4").value;
  a5 = document.getElementById("a5").value;
  a6 = document.getElementById("a6").value;
  a7 = document.getElementById("a7").value;
  a8 = document.getElementById("a8").value;
  a9 = document.getElementById("a9").value;

  let a, b, c, d, e, f, g, h, i;
  a = document.getElementById("a1");
  b = document.getElementById("a2");
  c = document.getElementById("a3");
  d = document.getElementById("a4");
  e = document.getElementById("a5");
  f = document.getElementById("a6");
  g = document.getElementById("a7");
  h = document.getElementById("a8");
  i = document.getElementById("a9");

  if ((a1 === 'x' || a1 === 'X') && (a2 === 'x' || a2 === 'X') && (a3 === 'x' || a3 === 'X')) {
    p.innerHTML = 'X Won';
    d.disabled = true;
    e.disabled = true;
    f.disabled = true;
    g.disabled = true;
    h.disabled = true;
    i.disabled = true;

    a.style.color = colr;
    b.style.color = colr;
    c.style.color = colr;
    a.style.backgroundColor = bg;
    b.style.backgroundColor = bg;
    c.style.backgroundColor = bg;
  }
  else if ((a4 === 'x' || a4 === 'X') && (a5 === 'x' || a5 === 'X') && (a6 === 'x' || a6 === 'X')) {
    p.innerHTML = 'X Won';
    a.disabled = true;
    b.disabled = true;
    c.disabled = true;
    g.disabled = true;
    h.disabled = true;
    i.disabled = true;

    d.style.color = colr;
    e.style.color = colr;
    f.style.color = colr;
    d.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    f.style.backgroundColor = bg;
  }
  else if ((a7 === 'x' || a7 === 'X') && (a8 === 'x' || a8 === 'X') && (a9 === 'x' || a9 === 'X')) {
    p.innerHTML = 'X Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    e.disabled = true;
    c.disabled = true;

    g.style.color = colr;
    h.style.color = colr;
    i.style.color = colr;
    g.style.backgroundColor = bg;
    h.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
  }
  else if ((a1 === 'x' || a1 === 'X') && (a4 === 'x' || a4 === 'X') && (a7 === 'x' || a7 === 'X')) {
    p.innerHTML = 'X Won';
    b.disabled = true;
    e.disabled = true;
    d.disabled = true;
    c.disabled = true;
    h.disabled = true;
    i.disabled = true;

    a.style.color = colr;
    d.style.color = colr;
    g.style.color = colr;
    a.style.backgroundColor = bg;
    d.style.backgroundColor = bg;
    g.style.backgroundColor = bg;
  }
  else if ((a5 === 'x' || a5 === 'X') && (a2 === 'x' || a2 === 'X') && (a8 === 'x' || a8 === 'X')) {
    p.innerHTML = 'X Won';
    d.disabled = true;
    a.disabled = true;
    f.disabled = true;
    g.disabled = true;
    c.disabled = true;
    i.disabled = true;

    e.style.color = colr;
    b.style.color = colr;
    h.style.color = colr;
    e.style.backgroundColor = bg;
    b.style.backgroundColor = bg;
    h.style.backgroundColor = bg;
  }
  else if ((a6 === 'x' || a6 === 'X') && (a9 === 'x' || a9 === 'X') && (a3 === 'x' || a3 === 'X')) {
    p.innerHTML = 'X Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    e.disabled = true;
    g.disabled = true;
    h.disabled = true;

    f.style.color = colr;
    i.style.color = colr;
    c.style.color = colr;
    f.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
    c.style.backgroundColor = bg;
  }
  else if ((a1 === 'x' || a1 === 'X') && (a9 === 'x' || a9 === 'X') && (a5 === 'x' || a5 === 'X')) {
    p.innerHTML = 'X Won';
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    g.disabled = true;
    h.disabled = true;
    c.disabled = true;

    a.style.color = colr;
    e.style.color = colr;
    i.style.color = colr;
    a.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
  }
  else if ((a3 === 'x' || a3 === 'X') && (a5 === 'x' || a5 === 'X') && (a7 === 'x' || a7 === 'X')) {
    p.innerHTML = 'X Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    h.disabled = true;
    i.disabled = true;

    c.style.color = colr;
    e.style.color = colr;
    g.style.color = colr;
    c.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    g.style.backgroundColor = bg;
  }

  //for o player
  else if ((a1 === 'o' || a1 === 'O') && (a2 === 'o' || a2 === 'O') && (a3 === 'o' || a3 === 'O')) {
    p.innerHTML = 'O Won';
    d.disabled = true;
    e.disabled = true;
    f.disabled = true;
    g.disabled = true;
    h.disabled = true;
    i.disabled = true;

    a.style.color = colr;
    b.style.color = colr;
    c.style.color = colr;
    a.style.backgroundColor = bg;
    b.style.backgroundColor = bg;
    c.style.backgroundColor = bg;
  }
  else if ((a4 === 'o' || a4 === 'O') && (a5 === 'o' || a5 === 'O') && (a6 === 'o' || a6 === 'O')) {
    p.innerHTML = 'O Won';
    a.disabled = true;
    b.disabled = true;
    c.disabled = true;
    g.disabled = true;
    h.disabled = true;
    i.disabled = true;

    d.style.color = colr;
    e.style.color = colr;
    f.style.color = colr;
    d.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    f.style.backgroundColor = bg;
  }
  else if ((a7 === 'o' || a7 === 'O') && (a8 === 'o' || a8 === 'O') && (a9 === 'o' || a9 === 'O')) {
    p.innerHTML = 'O Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    e.disabled = true;
    c.disabled = true;

    g.style.color = colr;
    h.style.color = colr;
    i.style.color = colr;
    g.style.backgroundColor = bg;
    h.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
  }
  else if ((a1 === 'o' || a1 === 'O') && (a4 === 'o' || a4 === 'O') && (a7 === 'o' || a7 === 'O')) {
    p.innerHTML = 'O Won';
    b.disabled = true;
    e.disabled = true;
    d.disabled = true;
    c.disabled = true;
    h.disabled = true;
    i.disabled = true;

    a.style.color = colr;
    d.style.color = colr;
    g.style.color = colr;
    a.style.backgroundColor = bg;
    d.style.backgroundColor = bg;
    g.style.backgroundColor = bg;
  }
  else if ((a5 === 'o' || a5 === 'O') && (a2 === 'o' || a2 === 'O') && (a8 === 'o' || a8 === 'O')) {
    p.innerHTML = 'O Won';
    d.disabled = true;
    a.disabled = true;
    f.disabled = true;
    g.disabled = true;
    c.disabled = true;
    i.disabled = true;

    e.style.color = colr;
    b.style.color = colr;
    h.style.color = colr;
    e.style.backgroundColor = bg;
    b.style.backgroundColor = bg;
    h.style.backgroundColor = bg;
  }
  else if ((a6 === 'O' || a6 === 'o') && (a9 === 'o' || a9 === 'O') && (a3 === 'o' || a3 === 'O')) {
    p.innerHTML = 'O Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    e.disabled = true;
    g.disabled = true;
    h.disabled = true;

    f.style.color = colr;
    i.style.color = colr;
    c.style.color = colr;
    f.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
    c.style.backgroundColor = bg;
  }
  else if ((a1 === 'o' || a1 === 'O') && (a9 === 'o' || a9 === 'O') && (a5 === 'o' || a5 === 'O')) {
    p.innerHTML = 'O Won';
    c.disabled = true;
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    h.disabled = true;
    g.disabled = true;

    a.style.color = colr;
    e.style.color = colr;
    i.style.color = colr;
    a.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    i.style.backgroundColor = bg;
  }
  else if ((a3 === 'o' || a3 === 'O') && (a5 === 'o' || a5 === 'O') && (a7 === 'o' || a7 === 'O')) {
    p.innerHTML = 'O Won';
    a.disabled = true;
    b.disabled = true;
    d.disabled = true;
    f.disabled = true;
    h.disabled = true;
    i.disabled = true;

    c.style.color = colr;
    e.style.color = colr;
    g.style.color = colr;
    c.style.backgroundColor = bg;
    e.style.backgroundColor = bg;
    g.style.backgroundColor = bg;
  }
  else if ((a1 == 'x' || a1 == 'o') && (a2 == 'x' || a2 == 'o') && (a3 == 'x' || a3 == 'o') &&
    (a4 == 'x' || a4 == 'o') && (a5 == 'x' || a5 == 'o') && (a6 == 'x' || a6 == 'o') &&
    (a7 == 'x' || a7 == 'o') && (a8 == 'x' || a8 == 'o') && (a9 == 'x' || a9 == 'o')) {
    p.innerHTML = "Match Tie";
  }
  else {
    if (flag == 1) {
      p.innerHTML = "Player X Turn";
    } else {
      p.innerHTML = "Player O Turn";
    }
  }
}

flag = 1;

function b1() {
  document.getElementById('a1').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a1').value = 'x';
    document.getElementById('a1').innerHTML = 'x';
    document.getElementById('a1').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a1').value = 'o';
    document.getElementById('a1').disabled = true;
    flag = 1;
  }
}

function b2() {
  document.getElementById('a2').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a2').value = 'x';
    document.getElementById('a2').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a2').value = 'o';
    document.getElementById('a2').disabled = true;
    flag = 1;
  }
}

function b3() {
  document.getElementById('a3').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a3').value = 'x';
    document.getElementById('a3').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a3').value = 'o';
    document.getElementById('a3').disabled = true;
    flag = 1;
  }
}

function b4() {
  document.getElementById('a4').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a4').value = 'x';
    document.getElementById('a4').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a4').value = 'o';
    document.getElementById('a4').disabled = true;
    flag = 1;
  }
}

function b5() {
  document.getElementById('a5').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a5').value = 'x';
    document.getElementById('a5').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a5').value = 'o';
    document.getElementById('a5').disabled = true;
    flag = 1;
  }
}

function b7() {
  document.getElementById('a7').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a7').value = 'x';
    document.getElementById('a7').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a7').value = 'o';
    document.getElementById('a7').disabled = true;
    flag = 1;
  }
}

function b8() {
  document.getElementById('a8').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a8').value = 'x';
    document.getElementById('a8').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a8').value = 'o';
    document.getElementById('a8').disabled = true;
    flag = 1;
  }
}

function b9() {
  document.getElementById('a9').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a9').value = 'x';
    document.getElementById('a9').disabled = true;
    flag = 0;
  } else {
    document.getElementById('a9').value = 'o';
    document.getElementById('a9').disabled = true;
    flag = 1;
  }
}

function b6() {
  document.getElementById('a6').style.backgroundColor = colr;
  if (flag == 1) {
    document.getElementById('a6').value = 'x';
    document.getElementById('a6').disabled = true;

    flag = 0;
  } else {
    document.getElementById('a6').value = 'o';
    document.getElementById('a6').disabled = true;

    flag = 1;
  }
}