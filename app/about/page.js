"use client";
import { useState } from "react";
import { HandHeart } from "lucide-react";
import { Users } from "lucide-react";


export default function MediaPark() {
  const [openVideo, setOpenVideo] = useState(false);
  const [hover, setHover] = useState(false);
  const [hover1, setHover1] = useState(false);
  const [hover2, setHover2] = useState(false);
  const [hover3, setHover3] = useState(false);
  const [hover4, setHover4] = useState(false);
  const [hover5, setHover5] = useState(false);
  const [showMore, setShowMore] = useState(false);
  
  return (
    <>
      <div
        style={{
          position: "relative",
          width: "100%",
          backgroundColor: "#1c1c1e",
          fontFamily: "sans-serif",
          color: "#fff",
        }}
      >
        <header
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontWeight: "800",
                fontSize: "27px",
                letterSpacing: "1px",
              }}
            >
              MEDIAPARK
            </span>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#ccc",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Ру
              </button>

            <button
              style={{
                backgroundColor: "#fff",
                color: "#000",
                border: "none",
                fontWeight: "bold",
                padding: "6px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              O'z
            </button>
          </div>
        </header>

        <img
          src="/mediapark.jpg.jpg"
          alt="Background"
          style={{
            width: "100%",
            height: "100vh",
            objectFit: "cover",
          }}
        />
      </div>

     <div
  style={{
    background: "#f5f5f5",
    padding: "80px 60px",
  }}
>
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "30px",
          }}
        >
          Biz siz uchun qulaylik yaratamiz!
        </h1>

        <p
          style={{
            fontSize: "17px",
            color: "#374151",
            marginBottom: "70px",
          }}
        >
          Biz 2015-yilda O‘zbekistonda eng keng turdagi mahsulotlarni taklif
          qiluvchi birinchi do‘konlar tarmog‘i sifatida ochildik.
        </p>

        <h2
          style={{
            fontSize: "50px",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "30px",
          }}
        >
          Biz haqimizda
        </h2>

       <p
  style={{
    fontSize: "20px",
    lineHeight: "1.8",
    color: "#6b7280",
    maxWidth: "1400px",
  }}
>
          Mediapark - maishiy texnika sohasida O‘zbekistonning yetakchi
          do‘konlar tarmog‘i hisoblanadi. U 2015-yilda O‘zbekistondagi
          birinchi do‘konlar tarmog‘i sifatida o‘z faoliyatini boshlagan.
          Kompaniyamiz bugungacha millionlab yurtdoshlarimizga sifatli va
          hamyonbop mahsulotlarni yetkazib bergan va bu ishda davom etmoqda.
          Bizning 38 ta filialimiz mavjud bo‘lib, ular orqali doimiy oflayn va
          onlayn savdolar yo‘lga qo‘yilgan. Kompaniyamizning shiori —
          ishonchlilik, qulaylik va yetakchilik.
        </p>
      </div>
    
<div
  style={{
    background: "#f5f5f5",
    padding: "10px 60px",
  }}
> 
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "20px",
      marginTop: "60px",
    }}
  >
    <div style={{ background: "#fff", borderRadius: "20px", padding: "30px" }}>
      <h2 style={{ fontSize: "40px", fontWeight: "800", color: "#1f2937" }}>
        10 yil
      </h2>
      <p style={{ color: "#6b7280", marginTop: "20px" }}>
        Siz ishonishingiz mumkin bo‘lgan tajriba
      </p>
    </div>

    <div style={{ background: "#fff", borderRadius: "20px", padding: "30px" }}>
      <h2 style={{ fontSize: "40px", fontWeight: "800", color: "#1f2937" }}>
        35 ta
      </h2>
      <p style={{ color: "#6b7280", marginTop: "20px" }}>
        butun mamlakat bo‘ylab savdo nuqtalari
      </p>
    </div>

    <div style={{ background: "#fff", borderRadius: "20px", padding: "30px" }}>
      <h2 style={{ fontSize: "40px", fontWeight: "800", color: "#1f2937" }}>
        200+
      </h2>
      <p style={{ color: "#6b7280", marginTop: "20px" }}>
        Siz ishonadigan brend mahsulotlari mavjud
      </p>
    </div>

    <div style={{ background: "#fff", borderRadius: "20px", padding: "30px" }}>
      <h2 style={{ fontSize: "40px", fontWeight: "800", color: "#1f2937" }}>
        38 900 m²
      </h2>
      <p style={{ color: "#6b7280", marginTop: "20px" }}>
        Do‘konlarning umumiy maydoni
      </p>
    </div>
  </div>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "0.9fr 1.8fr",
    gap: "0px",
    marginTop: "40px",
  }} 
>
  <div
    style={{
      background: "#fff",
      borderRadius: "24px 0 0 24px",
      padding: "60px",
      minHeight: "430px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    <h2
      style={{
        fontSize: "60px",
        fontWeight: "800",
        color: "#111827",
        margin: 0,
      }}
    >
      21 000 <span style={{ color: "#ef3b14" }}>+</span>
    </h2>

    <p
      style={{
        marginTop: "30px",
        color: "#6b7280",
        fontSize: "18px",
        lineHeight: "1.8",
        maxWidth: "300px",
      }}
    >
      Biz sizga do‘konlarimizda 21 000 ta mahsulotning katta tanlovini
      taqdim etamiz.
    </p>
  </div>

<div
  style={{
    position: "relative",
    minHeight: "430px",
  }}
>
  {/* Rasm */}
 <div
  style={{
    position: "relative",
    minHeight: "430px",
  }}
>
  {/* Rasm */}
  <div
    style={{
      overflow: "hidden",
      borderRadius: "0 24px 24px 0",
      height: "430px",
    }}
  >
    <img
      src="/mediapark2.jpg"
      alt=""
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  {/* Qoramtir overlay */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: "0 24px 24px 0",
      background: "rgba(0,0,0,.25)",
      pointerEvents: "none",
    }}
  />
  <h2
  style={{
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "#fff",
    fontSize: "30px",
    fontWeight: "800",
    zIndex: 10, // qo'shing
  }}
>
  Biz qanday ishlayapmiz?
</h2>

  {/* Dumaloq tugma */}
 <div
  onClick={() =>
    window.open("https://www.youtube.com/watch?v=EPvr2krq6F8", "_blank")
  }
  style={{
    position: "absolute",
    top: "50%",
    left: "-35px",
    transform: "translateY(-50%)",
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "#ff4b1f",
    border: "5px solid #fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    zIndex: 100,
  }}
>
  <span
    style={{
      color: "#fff",
      fontSize: "32px",
      marginLeft: "5px",
      lineHeight: 1,
    }}
  >
    ▶
  </span>
</div>
</div>
  </div>
</div>
</div>
<div
  style={{
    background: "#f5f5f5",
    padding: "90px 60px",
  }}
>
  <h2
    style={{
      textAlign: "center",
      fontSize: "64px",
      fontWeight: "800",
      color: "#1f2937",
      marginBottom: "70px",
    }}
  >
    Qadriyatlar
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "20px",
    }}
  >
    {/* 1-card */}
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "24px",
        padding: "55px 40px",
        textAlign: "center",
      }}
    >
 <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  }}
>
  <HandHeart
    size={55}
    color="#ef3b14"
    strokeWidth={2}
  />
</div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#1f2937",
          marginBottom: "25px",
        }}
      >
        Qulaylikka intilish
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.9",
        }}
      >
        Biz har bir kichik detalda sizning qulayligingiz haqida
        qayg‘uramiz. Mediapark siz va oilangiz uchun turli xil
        mahsulotlarni taqdim etadi. Xarid qilgan mahsulotingiz sizga uzoq
        vaqt davomida va ishonchli xizmat qilishi uchun tovarlarning
        sifatiga alohida e’tibor qaratamiz.
      </p>
    </div>

    {/* 2-card */}
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "24px",
        padding: "55px 40px",
        textAlign: "center",
      }}
    >
 <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  }}
>
  <HandHeart
    size={55}
    color="#ef3b14"
    strokeWidth={2}
  />
</div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#1f2937",
          marginBottom: "25px",
          lineHeight: "1.4",
        }}
      >
        
        Doimiy o‘sish (Sifat ma’nosida yaxshirog‘iga intilish)
      </h3>
      

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.9",
        }}
      >
        Xodimlarimiz — bizning boyligimiz. Har bir jamoamiz a’zosi
        kompaniyamiz muvaffaqiyatining asosini tashkil etadi. Mediapark
        jamoasi mijozlarning ehtiyojlarini aniqlash va talablariga mos
        mahsulotlarni taklif qilish uchun tez va sifatli xizmat
        ko‘rsatishadi.
      </p>
    </div>

    {/* 3-card */}
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "24px",
        padding: "55px 40px",
        textAlign: "center",
      }}
    >
   <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  }}
>
  <Users
    size={55}
    color="#ef3b14"
    strokeWidth={2}
  />
</div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#1f2937",
          marginBottom: "25px",
        }}
      >
        Qiziquvchanlik
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.9",
        }}
      >
        Bu qadriyat bizga bozorni doimiy ravishda o‘rganish,
        mijozlar ehtiyojlarini tahlil qilish va ularga eng mos
        mahsulotlarni taklif qilish imkonini beradi.
      </p>
    </div>
  </div>
</div>
<div
  style={{
    background: "#f5f5f5",
    padding: "90px 60px",
  }}
>
  <h2
    style={{
      textAlign: "center",
      fontSize: "64px",
      fontWeight: "800",
      color: "#1f2937",
      marginBottom: "70px",
    }}
  >
    Mukofotlar
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "40px",
    }}
  >
    {/* 1-card */}
    <div>
 <div
  onMouseEnter={() => setHover(true)}
  onMouseLeave={() => setHover(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover ? "/rassm2.png" : "/rassm1.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
</div>
      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “BRAND 2021” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Chakana savdo. Maishiy texnika do‘konlari”
        nominatsiyasi g‘olibi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2021
      </span>
    </div>

    {/* 2-card */}
    <div>
      <img
        src="/rassm3.png"
        alt=""
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      />

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “TAF! 2022” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Milliy qadriyatlardan foydalanilgan
        kampaniya” nominatsiyasi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2022
      </span>
    </div>

    {/* 3-card */}
    <div>
        <img
        src="/rassm4.png"
        alt=""
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      />

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “Brand 2019” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Iste’molchilar tanlovi”
        nominatsiyasi g‘olibi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2019
      </span>
    </div>
  </div>
</div>
<div
  style={{
    background: "#f5f5f5",
    padding: "90px 60px",
  }}
>

 
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "40px",
    }}
  >
    {/* 1-card */}
    <div>
 <div
  onMouseEnter={() => setHover1(true)}
  onMouseLeave={() => setHover1(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover1 ? "/rassm6.png" : "/rassm5.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
  </div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “BRAND 2021” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Chakana savdo. Maishiy texnika do‘konlari”
        nominatsiyasi g‘olibi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2021
      </span>
    </div>

    {/* 2-card */}
    <div>
      <div
  onMouseEnter={() => setHover2(true)}
  onMouseLeave={() => setHover2(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover2 ? "/rassm8.png" : "/rassm7.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
  </div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “TAF! 2022” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Milliy qadriyatlardan foydalanilgan
        kampaniya” nominatsiyasi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2022
      </span>
    </div>

    {/* 3-card */}
    <div>
      <div
  onMouseEnter={() => setHover3(true)}
  onMouseLeave={() => setHover3(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover3 ? "/rassm10.png" : "/rassm9.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
  </div>

      <h3
        style={{
          fontSize: "28px",
          fontWeight: "800",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        “Brand 2019” mukofoti
      </h3>

      <p
        style={{
          color: "#6b7280",
          fontSize: "18px",
          lineHeight: "1.8",
          marginBottom: "12px",
        }}
      >
        “Iste’molchilar tanlovi”
        nominatsiyasi g‘olibi
      </p>

      <span
        style={{
          color: "#374151",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        2019
      </span>
    </div>
  </div>
</div>

{!showMore && (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      marginTop: "70px",
    }}
  >
    <button
      onClick={() => setShowMore(true)}
      style={{
        background: "#ef3b14",
        color: "#fff",
        border: "none",
        padding: "18px 45px",
        borderRadius: "10px",
        fontSize: "18px",
        fontWeight: "700",
        cursor: "pointer",
      }}
    >
      Barcha mukofotlar
    </button>
  </div>
)}
{showMore && (
  <>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "40px",
        marginTop: "60px",
      }}
    >
      {/* 1-karta */}
      <div>
             <div
  onMouseEnter={() => setHover4(true)}
  onMouseLeave={() => setHover4(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover4 ? "/rassm10.png" : "/rassm9.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
  </div>

        <h3
          style={{
            fontSize: "28px",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "20px",
          }}
        >
          “MAKON Marketing Forum 2023”
        </h3>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
            lineHeight: "1.8",
            marginBottom: "12px",
          }}
        >
          General Partner mukofoti
        </p>

        <span
          style={{
            color: "#374151",
            fontSize: "18px",
            fontWeight: "600",
          }}
        >
          2023
        </span>
      </div>

      {/* 2-karta */}
      <div>
 <div
  onMouseEnter={() => setHover5(true)}
  onMouseLeave={() => setHover5(false)}
  style={{
    width: "100%",
    cursor: "pointer",
  }}
>
  <img
    src={hover5 ? "/rassm10.png" : "/rassm9.png"}
    alt=""
    style={{
      width: "100%",
      borderRadius: "10px",
      transition: "0.3s",
    }}
  />
  </div>

        <h3
          style={{
            fontSize: "28px",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "20px",
          }}
        >
          “TAF! 2022” mukofoti
        </h3>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
            lineHeight: "1.8",
            marginBottom: "12px",
          }}
        >
          Marketing kampaniyasi nominatsiyasi
        </p>

        <span
          style={{
            color: "#374151",
            fontSize: "18px",
            fontWeight: "600",
          }}
        >
          2022
        </span>
      </div>
    </div>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "60px",
      }}
    >
      <button
        onClick={() => setShowMore(false)}
        style={{
          background: "#ef3b14",
          color: "#fff",
          border: "none",
          padding: "18px 45px",
          borderRadius: "10px",
          fontSize: "18px",
          fontWeight: "700",
          cursor: "pointer",
        }}
      >
        Yopish
      </button>
    </div>
  </>
)}
    </>
  );
}