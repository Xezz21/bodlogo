// Хэрэглэгчээс тоо оруулах цонх гаргана
function run10() {
    const input = prompt("Тоогоо оруулна уу:");

    // Palindrom тоо эсэхийг шалгах функц
    function palind(num) {
        // Тоог тэмдэгт мөрөнд хувиргана
        const str = num.toString();
        
        // Мөрийн бүх үсгийг салгаж авч, эргүүлж, дахин нэгтгэнэ
        const reversedStr = str.split('')  // үсгийг салган массив болгоно
            .reverse()                     // массивыг урвуу эрэмбэлнэ
            .join('');                      // массивыг дахин мөр болгоно
        
        // Эхний мөр ба эргүүлсэн мөр адилхан эсэхийг шалгана
        return str === reversedStr;
    }

    // #result div-г авах
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх

    // Хэрэглэгч cancel дараагүй эсэхийг шалгана
    if (input !== null) {
        // Орлуулсан утгыг тоо болгон хувиргана
        const num = Number(input);
        
        // Тоо мөн эсэхийг шалгана
        if (!isNaN(num)) {
            // Palindrom эсэхийг шалгана
            if (palind(num)) {
                // Palindrom бол #result дээр харуулна
                resultDiv.innerText = num + " bol palindrom too yum.";
                console.log(num + " bol palindrom too yum."); // console
            } else {
                // Palindrom биш бол #result дээр харуулна
                resultDiv.innerText = num + " bol palindrom too bish yum.";
                console.log(num + " bol palindrom too bish yum."); // console
            }
        } else {
            // Тоо биш утга оруулсан бол #result дээр харуулна
            resultDiv.innerText = "Too oruulna uu.";
            console.log("Too oruulna uu."); // console
        }
    }
}
