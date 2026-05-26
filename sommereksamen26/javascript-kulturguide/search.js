//Dette er blevet indsat fra ChatGPT, og er til vores søgefelt på siden.
//Man kan søge efter forside, Asien, Japan, om os og kontakter
document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const search = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  const pages = {
    forside: "index.html",

    asien: "asien.html",

    japan: "japan.html",

    "om os": "omos.html",

    kontakter: "kontakter.html",

    kontakt: "kontakter.html",
  };

  if (pages[search]) {
    window.location.href = pages[search];
  } else {
    alert("Ingen side fundet");
  }
});

//Denne JS kode tager brugernes input, og sender dem videre til de forskellige sider,
//hvis der er et match med listen og siderne. Er der ikke et match så bliver der vist en fejlbesked.
