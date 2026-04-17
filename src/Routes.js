function doGet(e) {
  // Set default page
  var page = 'index'; 
  
  // Tangkap parameter jika ada
  if (e && e.parameter && e.parameter.page) {
    page = e.parameter.page.toLowerCase(); // Jadikan huruf kecil agar aman
  }

  // Logika percabangan
  var htmlFile;
  if (page === 'admin') {
    htmlFile = 'Admin';
  } else if (page === 'profil' || page === 'profile') { // Antisipasi typo
    htmlFile = 'Profil';
  } else {
    htmlFile = 'Index';
  }

  // Render halaman
  return HtmlService.createTemplateFromFile(htmlFile)
    .evaluate()
    .setTitle('SIM Paskibraka 2026')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}