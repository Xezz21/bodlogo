// 'alphawolf' функц 3 тоо авна
function run4() {
    // 'alphawolf' функц тодорхойлж байна
    function alphawolf(a, b, c) {
        // Math.max ашиглан хамгийн их утгыг буцаана
        return Math.max(a, b, c); // хамгийн ихийг буцаана
    }

    // Хэрэглэгчээс 3 тоог авна (float)
    let n1 = parseFloat(prompt("1r too:"));
    let n2 = parseFloat(prompt("2r too:"));
    let n3 = parseFloat(prompt("3r too:"));

    // хамгийн их тоог #result div дээр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Hamgiin ih too: " + alphawolf(n1, n2, n3);

    // хамгийн их тоог консол дээр хэвлэнэ
    console.log("ih too->:", alphawolf(n1, n2, n3));
}
