const fd = document.getElementById('fdCounter');

let fdCount = 0;

function foodIncrement() {
    fdCount = fdCount + 100;
    fd.innerText = fdCount;
    updateTotal();
}


const wc = document.getElementById('wcCounter');

let wcCount = 0;

function waterCupIncrement() {
    wcCount = wcCount + 1;
    wc.innerText = wcCount;
    updateTotal();
}



const exm = document.getElementById('exmCounter');

let exmcount = 0;

function exerciseMinIncrement() {
    exmcount = exmcount + 10;
    exm.innerText = exmcount;
    updateTotal();
}

function exerciseMinDecrement() {
    exmcount = exmcount - 10;
    exm.innerText = exmcount;
    updateTotal();
}

function updateTotal() {
    const total = fdCount + wcCount + exmcount;
    document.getElementById('totalCounters').innerText = total;
}

function resetAll() {
    fdCount = 0;
    wcCount = 0;
    exmcount = 0;

    fd.innerText = 0;
    wc.innerText = 0;
    exm.innerText = 0;
    updateTotal();
}




/*const tlc = document.getElementById('totalCounters');
let totalCounts = fdCount + wcCount + exmcount;

let counts = fdCount + wcCount + exmcount;
alert(counts);*/