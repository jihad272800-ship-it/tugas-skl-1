import { useState } from 'react'

import './App.css'
function App() {
  const [keterangan, setKeterangan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [tipe, setTipe] = useState("awal");

  // DATA TRANSAKSI
  const [riwayat, setRiwayat] = useState([
    {
      id: 1,
      keterangan: "Uang Awal",
      jumlah: 500000,
      tipe: "awal",
      kategori: "Tabungan Awal",
    },
    {
      id: 2,
      keterangan: "Nabung Harian",
      jumlah: 20000,
      tipe: "tambah",
      kategori: "Tambah Tabungan",
    },
    {
      id: 3,
      keterangan: "Jajan",
      jumlah: 30000,
      tipe: "keluar",
      kategori: "Pengeluaran",
    },
  ]);

  // TOTAL MASUK
  const totalMasuk = riwayat
    .filter(
      (item) =>
        item.tipe === "awal" ||
        item.tipe === "tambah"
    )
    .reduce((acc, item) => acc + item.jumlah, 0);

  // TOTAL KELUAR
  const totalKeluar = riwayat
    .filter((item) => item.tipe === "keluar")
    .reduce((acc, item) => acc + item.jumlah, 0);

  // TOTAL SALDO
  const saldo = totalMasuk - totalKeluar;

  // TOTAL TRANSAKSI
  const totalTransaksi = riwayat.length;

  // SIMPAN TRANSAKSI
  const handleSimpan = () => {
    if (!keterangan || !jumlah) {
      alert("Isi semua data dulu!");
      return;
    }

    const kategori =
      tipe === "awal"
        ? "Tabungan Awal"
        : tipe === "tambah"
        ? "Tambah Tabungan"
        : "Pengeluaran";

    const dataBaru = {
      id: Date.now(),
      keterangan: keterangan,
      jumlah: Number(jumlah),
      tipe: tipe,
      kategori: kategori,
    };

    setRiwayat([dataBaru, ...riwayat]);

    setKeterangan("");
    setJumlah("");
    setTipe("awal");
  };

  // RESET
  const handleReset = () => {
    setRiwayat([]);
  };

  // HAPUS TRANSAKSI
  const hapusTransaksi = (id) => {
    const hasil = riwayat.filter(
      (item) => item.id !== id
    );

    setRiwayat(hasil);
  };

  return (
    <div
      style={{
        background: "#edf5ef",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "450px",
          margin: "auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            background: "#14833b",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2 style={{ margin: 0 }}>
            📒 Buku Tabungan Digital
          </h2>

          <p
            style={{
              marginTop: "5px",
              fontSize: "13px",
            }}
          >
            Catat dan kelola tabunganmu
          </p>
        </div>

        {/* SALDO */}
        <div
          style={{
            background: "white",
            marginTop: "15px",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#666" }}>
            💰 Total Saldo
          </p>

          <h1
            style={{
              color: "#14833b",
              margin: 0,
            }}
          >
            Rp {saldo.toLocaleString("id-ID")}
          </h1>
        </div>

        {/* INFO */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px",
          }}
        >
          {/* MASUK */}
          <div
            style={{
              flex: 1,
              background: "white",
              padding: "15px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "#14833b",
                margin: 0,
              }}
            >
              Rp{" "}
              {totalMasuk.toLocaleString("id-ID")}
            </h3>

            <small>Total Masuk</small>
          </div>

          {/* KELUAR */}
          <div
            style={{
              flex: 1,
              background: "white",
              padding: "15px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "#d93025",
                margin: 0,
              }}
            >
              Rp{" "}
              {totalKeluar.toLocaleString("id-ID")}
            </h3>

            <small>Pengeluaran</small>
          </div>

          {/* TRANSAKSI */}
          <div
            style={{
              flex: 1,
              background: "white",
              padding: "15px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "#2b50ff",
                margin: 0,
              }}
            >
              {totalTransaksi}
            </h3>

            <small>Transaksi</small>
          </div>
        </div>

        {/* FORM */}
        <div
          style={{
            background: "white",
            marginTop: "15px",
            padding: "15px",
            borderRadius: "15px",
          }}
        >
          <h3 style={{ color: "#14833b" }}>
            📝 Catat Transaksi
          </h3>

          {/* INPUT */}
          <input
            type="text"
            placeholder="Keterangan"
            value={keterangan}
            onChange={(e) =>
              setKeterangan(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              boxSizing: "border-box",
            }}
          />

          <input
            type="number"
            placeholder="Jumlah uang"
            value={jumlah}
            onChange={(e) =>
              setJumlah(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              boxSizing: "border-box",
            }}
          />

          {/* SELECT */}
          <select
            value={tipe}
            onChange={(e) =>
              setTipe(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          >
            <option value="awal">
              💰 Tabungan Awal
            </option>

            <option value="tambah">
              🟢 Tambah Tabungan
            </option>

            <option value="keluar">
              🔴 Pengeluaran
            </option>
          </select>

          {/* BUTTON */}
          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={handleSimpan}
              style={{
                flex: 1,
                background: "#14833b",
                color: "white",
                border: "none",
                padding: "12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✅ Simpan
            </button>

            <button
              onClick={handleReset}
              style={{
                flex: 1,
                background: "#f1f1f1",
                border: "none",
                padding: "12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {/* RIWAYAT */}
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: "#14833b" }}>
            📋 Riwayat Transaksi
          </h3>

          {riwayat.map((item) => (
            <div
              key={item.id}
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "15px",
                marginBottom: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* KIRI */}
              <div>
                <h4
                  style={{
                    margin: 0,
                    color: "#333",
                  }}
                >
                  {item.keterangan}
                </h4>

                <small style={{ color: "#777" }}>
                  {item.kategori}
                </small>
              </div>

              {/* KANAN */}
              <div
                style={{
                  textAlign: "right",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    color:
                      item.tipe === "keluar"
                        ? "#d93025"
                        : "#14833b",
                  }}
                >
                  {item.tipe === "keluar"
                    ? "-Rp "
                    : "+Rp "}

                  {item.jumlah.toLocaleString(
                    "id-ID"
                  )}
                </div>

                <button
                  onClick={() =>
                    hapusTransaksi(item.id)
                  }
                  style={{
                    marginTop: "5px",
                    background: "#ffe1e1",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    color: "#d93025",
                    cursor: "pointer",
                  }}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;