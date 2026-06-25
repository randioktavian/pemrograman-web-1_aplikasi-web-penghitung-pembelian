function isiHarga() {

    let produk = document.getElementById("namaProduk");
    let harga = produk.value;

    document.getElementById("hargaProduk").value =
        Number(harga).toLocaleString("id-ID");
}

function hitungBonus() {

    let nama = document.getElementById("namaPelanggan").value;
    let produk = document.getElementById("namaProduk");
    let namaProduk = produk.options[produk.selectedIndex].text;
    let harga = Number(produk.value);
    let jumlah = Number(document.getElementById("jumlahPembelian").value);

    if(nama === "" || produk.value === "" || jumlah <= 0){
        alert("Semua data wajib diisi!");
        return;
    }

    let totalBelanja = harga * jumlah;

    let potongan = 0;

    if(totalBelanja >= 400000){
        potongan = totalBelanja * 0.10;
    }

    let totalBayar = totalBelanja - potongan;

    document.getElementById("outNama").innerHTML = nama;
    document.getElementById("outProduk").innerHTML = namaProduk;
    document.getElementById("outBelanja").innerHTML =
        "Rp " + totalBelanja.toLocaleString("id-ID");

    document.getElementById("outPotongan").innerHTML =
        "Rp " + potongan.toLocaleString("id-ID");

    document.getElementById("outBayar").innerHTML =
        "Rp " + totalBayar.toLocaleString("id-ID");
}

function resetForm(){

    document.getElementById("namaPelanggan").value = "";
    document.getElementById("namaProduk").selectedIndex = 0;
    document.getElementById("hargaProduk").value = "";
    document.getElementById("jumlahPembelian").value = "";

    document.getElementById("outNama").innerHTML = "";
    document.getElementById("outProduk").innerHTML = "";
    document.getElementById("outBelanja").innerHTML = "";
    document.getElementById("outPotongan").innerHTML = "";
    document.getElementById("outBayar").innerHTML = "";
}