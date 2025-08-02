let rangeTl = document.getElementById('tlr'),
    rangeTr = document.getElementById('trr'),
    rangeBl = document.getElementById('blr'),
    rangeBr = document.getElementById('brr');


let resultTl = document.getElementById('result-tlr'),
    resultTr = document.getElementById('result-trr'),
    resultBl = document.getElementById('result-blr'),
    resultBr = document.getElementById('result-brr');

let inputs = document.querySelectorAll('.input'),
    cube = document.getElementById('cube');

function changeRadius() {
    resultTl.innerHTML = rangeTl.value;
    resultTr.innerHTML = rangeTr.value;
    resultBl.innerHTML = rangeBl.value;
    resultBr.innerHTML = rangeBr.value;

    cube.style.borderRadius = rangeTl.value + 'px ' + rangeTr.value + 'px ' + rangeBr.value + 'px ' + rangeBl.value + 'px ';

};

for(node of inputs) {
    node.addEventListener('input', changeRadius);
}

let BorderButton = document.getElementById('button')
let output = document.getElementById('BorderRadiusOutput');

BorderButton.addEventListener('click',() => {
    let borderRadius = `${rangeTl.value}px ${rangeTr.value}px ${rangeBr.value}px ${rangeBl.value}px`;
    output.innerHTML = `border-radius: ${borderRadius};`;
});



