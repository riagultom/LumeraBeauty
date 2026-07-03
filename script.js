// ===============================
// DATA HARGA PRODUK
// ===============================

const produk = document.getElementById("produk");
const jumlah = document.getElementById("jumlah");
const harga = document.getElementById("harga");
const total = document.getElementById("total");
const form = document.getElementById("formTransaksi");

// Mengubah harga saat produk dipilih
produk.addEventListener("change", function () {

    let hargaProduk = Number(this.value);

    if (hargaProduk > 0) {
        harga.value = "Rp " + hargaProduk.toLocaleString("id-ID");
    } else {
        harga.value = "";
    }

    hitungTotal();

});

// Mengubah total saat jumlah diisi
jumlah.addEventListener("input", hitungTotal);

function hitungTotal() {

    let hargaProduk = Number(produk.value);
    let jml = Number(jumlah.value);

    if (hargaProduk > 0 && jml > 0) {

        let hasil = hargaProduk * jml;

        total.value = "Rp " + hasil.toLocaleString("id-ID");

    } else {

        total.value = "";

    }

}

// ===============================
// SIMPAN DATA
// ===============================

form.addEventListener("submit", function(e){

    e.preventDefault();

    let nama = document.getElementById("nama").value;

    if(nama=="" || produk.value=="" || jumlah.value==""){

        alert("Silakan lengkapi semua data!");

        return;

    }

    let data = {

        nama:nama,

        produk:produk.options[produk.selectedIndex].text,

        jumlah:jumlah.value,

        harga:harga.value,

        total:total.value

    };

    let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

    transaksi.push(data);

    localStorage.setItem("transaksi",JSON.stringify(transaksi));

    alert("Transaksi berhasil disimpan!");

    form.reset();

    harga.value="";

    total.value="";

});