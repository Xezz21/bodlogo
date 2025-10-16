// Анхны тоо эсэхийг шалгах функц
function run11() {
    // Анхны тоо эсэхийг шалгах функц
    function isPrime(num) {
        if (num < 2) return false; // 2-с бага тоо анхны тоо биш
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    }

    // Палиндром эсэхийг шалгах функц
    function isPalindrome(num) {
        const str = num.toString();
        const reversedStr = str.split('').reverse().join('');
        return str === reversedStr;
    }

    // #result div-г авах
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх

    // Хэрэглэгчээс n тоог авна
    const n = parseInt(prompt("n toog oruulna uu:"));

    // Палиндром анхны тоог хадгалах массив
    let palPrimes = [];

    // 2-с n хүртэлх бүх тоог шалгана
    for (let i = 2; i <= n; i++) {
        if (isPrime(i) && isPalindrome(i)) {
            palPrimes.push(i); // Палиндром анхны тоог массивт нэмнэ
            console.log(i); // Консолд хэвлэнэ
        }
    }

    // #result div дээр бүх палиндром анхны тоог нэг мөрөөр харуулна
    if (palPrimes.length > 0) {
        resultDiv.innerText = "Palindrom anhnii toonuud: " + palPrimes.join(", ");
    } else {
        resultDiv.innerText = "2-с " + n + " hurtel Palindrom too ugui";
    }
}
