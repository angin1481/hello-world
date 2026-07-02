console.log("Halo dari Javascript!")

//kode di bawah untuk tombol alert salam

const tombol = document.querySelector("#greeting-btn");

tombol.addEventListener("click", function () {
    alert("Haiii, aku Angin! Salam kenal yaa~");
});