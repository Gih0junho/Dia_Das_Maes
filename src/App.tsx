import "./App.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const escala = 1 + scrollY * 0.003;

  const memorias = [
    { text: "Foi ela quem me ensinou a acreditar.", img: "/fotos/mae1.jpeg" },
    { text: "Seu cuidado sempre foi meu abrigo.", img: "/fotos/mae2.jpeg" },
    { text: "Cada conselho virou força.", img: "/fotos/mae3.jpeg" },
    { text: "Mesmo em silêncio, ela me guiava.", img: "/fotos/mae4.jpeg" },
    { text: "Seu amor construiu quem eu sou.", img: "/fotos/mae5.jpeg" },
    { text: "Ela nunca desistiu de mim.", img: "/fotos/mae6.jpeg" },
    { text: "Minha primeira referência de amor.", img: "/fotos/mae7.jpeg" },
    { text: "O mundo começou com o abraço dela.", img: "/fotos/mae8.jpeg" },
    { text: "Tudo faz sentido por causa dela.", img: "/fotos/mae9.jpeg" },
    { text: "Obrigado por existir, mãe ❤️", img: "/fotos/mae10.jpeg" }
  ];

  return (
    <>
      {/* UNIVERSO */}
      <section className="universo">
        <div className="particulas">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}></span>
          ))}
        </div>

        <div
          className="estrela"
          style={{
            transform: `scale(${escala}) translateY(${scrollY * 0.15}px)`
          }}
        />

        <h1
          className="frase"
          style={{ opacity: Math.max(0, 1 - scrollY / 300) }}
        >
          Antes de qualquer conquista,
          <br /> existiu alguém que acreditou primeiro.
        </h1>

        <span
          className="scroll"
          style={{ opacity: Math.max(0, 1 - scrollY / 200) }}
        >
          role ↓
        </span>
      </section>

      {/* MEMÓRIAS */}
      <section className="memorias">
        {memorias.map((memoria, i) => (
          <motion.div
            key={i}
            className="polaroid"
            initial={{ opacity: 0, y: 60, rotate: i % 2 === 0 ? -8 : 8 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -4 : 4 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            viewport={{ once: true }}
            style={{
              top: `${i * 220 + 80}px`,
              left: i % 2 === 0 ? "8%" : "55%",
              position: "absolute"
            }}
          >
            <div
              className="foto"
              style={{
                backgroundImage: `url(${memoria.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            />

            <p>{memoria.text}</p>
          </motion.div>
        ))}
      </section>
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
      {/* MENSAGENS */}
      <section className="mensagens">
        {["Amor que constrói tudo", "Força silenciosa", "Base de tudo"].map(
          (text, i) => (
            <motion.div
              key={i}
              className="card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {text}
            </motion.div>
          )
        )}
      </section>

      {/* FINAL */}
      <section className="final">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Feliz Dia das Mães
        </motion.h2>

        <p>Obrigado por tudo ❤️</p>
      </section>
    </>
  );
}

export default App;