// 'Averagemf' функц 3 тоо авна, дундажийг олно
function run6() {
    // 'Averagemf' функц тодорхойлж байна
    function Averagemf(a, b, c) {
        // бүх тоог нэмээд 3-т хуваана
        return (a + b + c) / 3; // бүх тоог нэмээд 3-т хуваана
    }

    // Хэрэглэгчээс 3 тоо авна (float)
    let n1 = parseFloat(prompt("1r too:"));
    let n2 = parseFloat(prompt("2r too:"));
    let n3 = parseFloat(prompt("3r too:"));

    // Дундаж утгыг олж ave-д хадгална
    let ave = Averagemf(n1, n2, n3);

    // Дундаж утгыг #result div дээр 1 оронтойгоор харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Dundaj: " + ave.toFixed(1);

    // Дундаж утгыг консол дээр 1 оронтойгоор хэвлэнэ
    console.log("Dundaj:", ave.toFixed(1));
}
