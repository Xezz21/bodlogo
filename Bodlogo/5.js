// 'MidFing' функц 3 тоо авна, дундаж утгыг олно
function run5() {
    // 'MidFing' функц тодорхойлж байна
    function MidFing(a, b, c) {

        // a нь бусад хоёр тооны хооронд байвал a-г буцаана
        if ((a >= b && a <= c) || (a >= c && a <= b)) {
            return a;

        // b нь бусад хоёр тооны хооронд байвал b-г буцаана
        } else if ((b >= a && b <= c) || (b >= c && b <= a)) {
            return b;

        // c нь бусад хоёр тооны хооронд байвал c-г буцаана
        } else if ((c >= a && c <= b) || (c >= b && c <= a)) {
            return c;

        // ямар ч тохиолдолд дундаж олдохгүй бол null буцаана
        } else {
            return null;
        }  // && - мөн, || - эсвэл
    }

    // Хэрэглэгчээс 3 тоо авна (float)
    let n1 = parseFloat(prompt("1r too:"));
    let n2 = parseFloat(prompt("2r too:"));
    let n3 = parseFloat(prompt("3r too:"));

    // Дундаж утгыг олж mid-д хадгална
    let mid = MidFing(n1, n2, n3);

    // Дундаж тоог #result div дээр харуулна
    let resultDiv = document.getElementById("result");
    resultDiv.style.display = "block"; // result box-г үзүүлэх
    resultDiv.innerText = "Dundah too: " + mid;

    // Дундаж тоог консол дээр хэвлэнэ
    console.log("Dundah too: ", mid);
}
