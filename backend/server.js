const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Koneksi ke MySQL (phpMyAdmin)
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "rumah_sakit"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ Terhubung ke MySQL!");
});


// GET semua pasien
app.get("/pasien", (req, res) => {
  db.query("SELECT * FROM pasien", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// POST tambah pasien
app.post("/pasien", (req, res) => {
  const { nama, umur, alamat } = req.body;
  db.query(
    "INSERT INTO pasien (nama, umur, alamat) VALUES (?, ?, ?)",
    [nama, umur, alamat],
    (err) => {
      if (err) throw err;
      res.json({ message: "✅ Data pasien ditambahkan" });
    }
  );
});

// PUT edit pasien
app.put("/pasien/:id", (req, res) => {
  const { id } = req.params;
  const { nama, umur, alamat } = req.body;
  db.query(
    "UPDATE pasien SET nama=?, umur=?, alamat=? WHERE id=?",
    [nama, umur, alamat, id],
    (err) => {
      if (err) throw err;
      res.json({ message: "✅ Data pasien diperbarui" });
    }
  );
});

// DELETE hapus pasien
app.delete("/pasien/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM pasien WHERE id=?", [id], (err) => {
    if (err) throw err;
    res.json({ message: "🗑️ Data pasien dihapus" });
  });
});

app.listen(3001, () => {
  console.log("🚀 Server berjalan di http://localhost:3001");
});
