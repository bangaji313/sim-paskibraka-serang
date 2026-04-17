function getDB() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getNomorWA(namaPencarian) {
  var sheet = getDB().getSheetByName("Profil_Caprov");
  if (!sheet) {
    return "";
  }

  var semuaData = sheet.getDataRange().getValues();
  for (var i = 1; i < semuaData.length; i++) {
    var nama = semuaData[i][1];
    if (String(nama).trim() === String(namaPencarian).trim()) {
      return semuaData[i][3] || "";
    }
  }

  return "";
}

function kirimNotifWA(target, pesan) {
  try {
    var options = {
      "method": "post",
      "headers": {
        "Authorization": FONNTE_TOKEN // Pastikan token ini benar di Config.js
      },
      "payload": {
        "target": String(target), // INI KUNCINYA: Memaksa angka menjadi teks/string
        "message": pesan
      }
    };
    var response = UrlFetchApp.fetch("https://api.fonnte.com/send", options);
    console.log("Response Fonnte: " + response.getContentText());
  } catch (e) {
    console.error("Error Fonnte: " + e.message);
  }
}

// FUNGSI KHUSUS UNTUK TESTING MANUAL DARI EDITOR GAS
function testKirimWA() {
  // Ganti dengan nomormu untuk ngetes
  kirimNotifWA("6282275521540", "Halo! Ini pesan testing otomatis dari Sistem Paskibraka Kota Serang.");
}

function getDaftarCaprov() {
  var sheet = getDB().getSheetByName("Profil_Caprov");
  if (!sheet) {
    throw new Error("Sheet 'Profil_Caprov' tidak ditemukan.");
  }

  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();
  if (lastRow < 2 || lastColumn < 1) {
    return [];
  }

  var headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  var namaColIndex = headers.indexOf("Nama_Lengkap") + 1;
  if (namaColIndex === 0) {
    throw new Error("Kolom 'Nama_Lengkap' tidak ditemukan di sheet Profil_Caprov.");
  }

  var values = sheet.getRange(2, namaColIndex, lastRow - 1, 1).getValues();

  return values
    .map(function (row) {
      return row[0];
    })
    .map(function (nama) {
      if (nama === null || nama === undefined) {
        return "";
      }
      return String(nama).trim();
    })
    .filter(function (nama) {
      return nama !== "";
    });
}

function simpanAbsensi(data) {
  var sheet = getDB().getSheetByName("Absensi");
  if (!sheet) {
    throw new Error("Sheet 'Absensi' tidak ditemukan.");
  }

  if (!data || !data.nama || !data.keterangan) {
    throw new Error("Data absensi tidak lengkap.");
  }

  var now = new Date();
  var timeZone = Session.getScriptTimeZone();
  var Timestamp = Utilities.formatDate(now, timeZone, "yyyy-MM-dd HH:mm:ss");
  var Tanggal = Utilities.formatDate(now, timeZone, "yyyy-MM-dd");
  var Titik_Kordinat = `${data.lat}, ${data.lng}`;
  var Link_Maps = `https://maps.google.com/?q=${data.lat},${data.lng}`;

  sheet.appendRow([
    Timestamp,
    "",
    data.nama,
    Tanggal,
    data.keterangan,
    Titik_Kordinat,
    Link_Maps,
  ]);

  var waktu_sekarang = Utilities.formatDate(now, timeZone, "HH:mm:ss");
  let nomorWA = getNomorWA(data.nama);
  if (nomorWA) {
    let pesan = `Yth. Bapak/Ibu Orang Tua/Wali,\n\nMenginformasikan bahwa *${data.nama}* telah melakukan absen *${data.keterangan}* di lokasi latihan pada pukul *${waktu_sekarang}*.\n\nCek titik lokasi kordinat: ${Link_Maps}\n\nTerima Kasih.\n- Tim Pelatih Paskibraka Kota Serang 2026`;
    kirimNotifWA(nomorWA, pesan);
  }

  return { success: true, message: "Absensi berhasil disimpan." };
}

function simpanNilaiFisik(data) {
  var sheet = getDB().getSheetByName("Fisik");
  if (!sheet) {
    throw new Error("Sheet 'Fisik' tidak ditemukan.");
  }

  var Timestamp = new Date();

  sheet.appendRow([
    Timestamp,
    "",
    data.nama,
    data.pertemuan,
    data.lari,
    data.pushup,
    data.situp,
    data.shuttlerun,
    data.backup,
  ]);

  return { success: true };
}

function updateProfil(data) {
  var sheet = getDB().getSheetByName("Profil_Caprov");
  if (!sheet) {
    throw new Error("Sheet 'Profil_Caprov' tidak ditemukan.");
  }

  var semuaData = sheet.getDataRange().getValues();
  for (var i = 1; i < semuaData.length; i++) {
    var nama = semuaData[i][1];
    if (String(nama).trim() === String(data.nama).trim()) {
      var row = i + 1;

      sheet.getRange(row, 3).setValue(data.sekolah);
      sheet.getRange(row, 4).setValue(data.waOrtu);
      sheet.getRange(row, 5).setValue(data.rekening);
      sheet.getRange(row, 6).setValue(data.baju);
      sheet.getRange(row, 7).setValue(data.penyakit);
      sheet.getRange(row, 8).setValue(data.goldar);

      return { success: true };
    }
  }

  throw new Error("Nama Caprov tidak ditemukan di sheet Profil_Caprov.");
}
