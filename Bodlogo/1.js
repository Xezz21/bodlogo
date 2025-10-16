function run1() { 
    // 'Uncle' гэдэг нэртэй функц тодорхойлж байна, 2 параметр (a, b)-г авна
    function Uncle(a, b) {  // function
        // Хэрэв a нь b-ээс их бол a-г буцаана, үгүй бол b-г буцаана (гуравдагч оператор ашигласан)
        return a > b ? a : b; // нөхцөл шалгах
    }

    // Хэрэглэгчээс "1st number:" гэж асуугаад, бичсэн утгыг бүхэл тоо (integer) болгож x-д хадгална
    let x = parseInt(prompt("1st number:"));

    // Хэрэглэгчээс "2nd number:" гэж асуугаад, бичсэн утгыг бүхэл тоо болгож y-д хадгална
    let y = parseInt(prompt("2nd number:")); // утга авна (int)

    // 'Uncle' функц руу x ба y-г дамжуулж, буцаасан хамгийн их утгыг #result div дээр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Hamgiin ih too: " + Uncle(x, y);

    // Хэрэв хүсвэл консольд хэвлэж болно
    console.log(Uncle(x, y)); // буцаасан утгыг харуулна
}
