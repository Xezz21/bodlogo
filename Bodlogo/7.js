// 'sorter' функц 3 тоо авна, жижигснээс их рүү эрэмбэлнэ
function run7() {
    // 'sorter' функц тодорхойлж байна
    function sorter(a, b, c) {
        // 3 тоог массив болгон хадгална
        let arr = [a, b, c];

        // sort() функц ашиглан массивыг өсөх дарааллаар эрэмбэлнэ
        arr.sort((x, y) => x - y); // arr дотор sort хийж буцаах

        // эрэмбэлсэн массивыг буцаана
        return arr;
    }

    // Хэрэглэгчээс 3 тоо авна (float)
    let n1 = parseFloat(prompt("1r too:"));
    let n2 = parseFloat(prompt("2r too:"));
    let n3 = parseFloat(prompt("3r too:"));

    // Эрэмбэлсэн массивыг DonenDusted-д хадгална
    let DonenDusted = sorter(n1, n2, n3);

    // Эрэмбэлсэн массивыг #result div дээр нэг мөрөөр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "ihsen daraalald erembelsen ni: " + DonenDusted.join(" ");

    // Массивын бүх элементийг консол дээр хэвлэнэ
    console.log("ihsen daraalald erembelsen ni:", DonenDusted.join(" ")); // бүгдийг нэг мөрт хэвлэх (join)
}
