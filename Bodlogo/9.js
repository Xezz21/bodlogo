// 'priem' функц нь өгөгдсөн тоо prime (анхны тоо) эсэхийг шалгана
function run9() {
    // 'priem' функц тодорхойлж байна
    function priem(num) {
        // 2-с sqrt(num) хүртэл бүх тоог шалгана
        for (let i = 2; i <= Math.sqrt(num); i++) { // анхны тоог шалгах нь
            // Хэрэв num нь i-д хуваагдвал prime биш
            if (num % i === 0) return false;
        }
        // Хуваагдаагүй бол prime
        return true;
    }

    // Хэрэглэгчээс тоо авна (float)
    let n1 = parseFloat(prompt("too:"));

    // #result div дээр prime эсэхийг харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    if (priem(n1)) {
        resultDiv.innerText = `${n1} yez.`; // prime бол
    } else {
        resultDiv.innerText = `${n1} nah.`; // prime биш бол
    }

    // Консол дээр бас хэвлэнэ
    if (priem(n1)) {
        console.log(`${n1} yez.`); // тэмдэгт мөрөнд оруулж хэвлэнэ
    } else {
        console.log(`${n1} nah.`);
    }
}
