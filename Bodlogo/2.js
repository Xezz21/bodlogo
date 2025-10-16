function run2() { 
    // 'Slick' нэртэй функц тодорхойлж байна, a ба b гэсэн хоёр утгыг авна
    function Slick(a, b) { // function
        // Хэрэв a нь b-ээс бага бол a-г буцаана, үгүй бол b-г буцаана (гуравдагч оператор ашигласан)
        return a < b ? a : b;
    }

    // Хэрэглэгчээс "1st number:" гэж асууж, оруулсан утгыг бүхэл тоо (integer) болгож x-д хадгална
    let x = parseInt(prompt("1st number:"));

    // Хэрэглэгчээс "2nd number:" гэж асууж, оруулсан утгыг бүхэл тоо болгож y-д хадгална
    let y = parseInt(prompt("2nd number:"));

    // Slick функцэд x ба y-г оруулж, буцаасан хамгийн бага утгыг #result div дээр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Hamgiin baga too:  " + Slick(x, y);

    // Slick функцийн үр дүнг консол дээр хэвлэнэ
    console.log(Slick(x, y));
}
