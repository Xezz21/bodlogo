function run3() {
    // 'smollest' нэртэй функц тодорхойлж байна, 3 тоо авна
    function smollest(a, b, c) { // 3 тоо авна
        // Math.min ашиглан хамгийн бага утгыг буцаана
        return Math.min(a, b, c); // хамгийн багийг буцаана
    }

    // Хэрэглэгчээс 3 тоо авна (float)
    let n1 = parseFloat(prompt("1r too:")); // 1-р тоо авна (float)
    let n2 = parseFloat(prompt("2r too:")); // 2-р тоо авна (float)
    let n3 = parseFloat(prompt("3r too:")); // 3-р тоо авна (float)

    // 'smollest' функц рүү утгуудыг дамжуулж, үр дүнг #result div дээр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Hamgiin baga too: " + smollest(n1, n2, n3);

    // Консол дээр бас хэвлэнэ
    console.log("Baga too->:", smollest(n1, n2, n3)); // хамгийн багийг хэвлэнэ
}
