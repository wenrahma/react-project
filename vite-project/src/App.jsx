import "./App.css";

export default function App() {
  const nama = "Wendi Rahmawan";
  const pekerjaan = "IT Technician";
  const tanggalLahir = new Date("2002-08-17");

  const date = new Date();
  const currentTime = date.getHours();

  let greeting;

  const customStyle = {
    color: "",
  };

  if (currentTime < 12) {
    greeting = "Good Morning";
    customStyle.color = "orange";
  } else if (currentTime < 18) {
    greeting = "Good Afternoon";
    customStyle.color = "green";
  } else {
    greeting = "Good Night";
    customStyle.color = "blue";
  }

  const films = [
    {
      title: "Weathering With You",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR03ToHJPDGcX8N-Bpmll_JXVBLzfleZ7nNtw&s",
    },
    {
      title: "Jujutsu Kaisen",
      image:
        "https://m.media-amazon.com/images/M/MV5BMjBlNTExMDAtMWZjZi00MDc5LWFkMjgtZDU0ZWQ5ODk3YWY5XkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "Ancika",
      image:
        "https://mojokstore.com/wp-content/uploads/2021/08/Ancika.jpg",
    },
  ];

  function cekZodiac() {
    const bulan = tanggalLahir.getMonth() + 1;
    const tanggal = tanggalLahir.getDate();

    let zodiac = "";

    if ((bulan === 1 && tanggal >= 20) || (bulan === 2 && tanggal <= 18)) {
      zodiac = "Aquarius";
    } else if (
      (bulan === 2 && tanggal >= 19) ||
      (bulan === 3 && tanggal <= 20)
    ) {
      zodiac = "Pisces";
    } else if (
      (bulan === 3 && tanggal >= 21) ||
      (bulan === 4 && tanggal <= 19)
    ) {
      zodiac = "Aries";
    } else if (
      (bulan === 4 && tanggal >= 20) ||
      (bulan === 5 && tanggal <= 20)
    ) {
      zodiac = "Taurus";
    } else if (
      (bulan === 5 && tanggal >= 21) ||
      (bulan === 6 && tanggal <= 20)
    ) {
      zodiac = "Gemini";
    } else if (
      (bulan === 6 && tanggal >= 21) ||
      (bulan === 7 && tanggal <= 22)
    ) {
      zodiac = "Cancer";
    } else if (
      (bulan === 7 && tanggal >= 23) ||
      (bulan === 8 && tanggal <= 22)
    ) {
      zodiac = "Leo";
    } else if (
      (bulan === 8 && tanggal >= 23) ||
      (bulan === 9 && tanggal <= 22)
    ) {
      zodiac = "Virgo";
    } else if (
      (bulan === 9 && tanggal >= 23) ||
      (bulan === 10 && tanggal <= 22)
    ) {
      zodiac = "Libra";
    } else if (
      (bulan === 10 && tanggal >= 23) ||
      (bulan === 11 && tanggal <= 21)
    ) {
      zodiac = "Scorpio";
    } else if (
      (bulan === 11 && tanggal >= 22) ||
      (bulan === 12 && tanggal <= 21)
    ) {
      zodiac = "Sagitarius";
    } else {
      zodiac = "Capricorn";
    }

    alert(`Zodiac kamu adalah ${zodiac}`);
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h1 className="heading">Perkenalan Diri</h1>
           <h2 style={customStyle}>{greeting}</h2>
        </div>

        <h2>Nama : {nama}</h2>
        <h2>Pekerjaan : {pekerjaan}</h2>
        <h2>
          Tanggal Lahir : {tanggalLahir.toLocaleDateString()}
        </h2>

        <button onClick={cekZodiac}>Cek Zodiac</button>

        <h2>Film Favorite</h2>

        <div className="film-container">
          {films.map((film) => {
            return (
              <div className="film-card" key={film.title}>
                <img src={film.image} alt="" />
                <p>{film.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}