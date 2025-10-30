import styles from "../../styles/Membros.module.css";
import { FaInstagram, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Membros() {
  const membros = [
    {
      nome: "Matheus Cabral",
      funcao: "Programador",
      email: "matheus.cabral24@nave.org.br",
      insta: "https://www.instagram.com/mathi.kkj?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      whatsapp: "https://wa.me/5521985423938",
      fotoClass: "m1",
    },
    {
      nome: "Matheus Cataldo",
      funcao: "Programador",
      email: "matheus.cataldo24@nave.org.br",
      insta: "https://www.instagram.com/mano_player_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      whatsapp: "https://wa.me/5521999417111",
      fotoClass: "m2",
    },
    {
      nome: "João Gabriel Vianna",
      funcao: "Programador Front-end",
      email: "joaogabrielgsvianna@gmail.com",
      insta: "https://www.instagram.com/joaogvianna/?hl=pt_BR",
      whatsapp: "https://wa.me/5521994910833",
      fotoClass: "m3",
    },
    {
      nome: "Lohanny Amaro",
      funcao: "Multimídia",
      email: "lohanny.amaro24@nave.org.br",
      insta: "https://www.instagram.com/lohanartz_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      whatsapp: "https://wa.me/5521992295054",
      fotoClass: "m4",
    },
    {
      nome: "Michel Duarte",
      funcao: "Multimídia",
      email: "michel.duarte@nave.org.br",
      insta: "https://www.instagram.com/slk_mitch?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      whatsapp: "https://wa.me/5521990172208",
      fotoClass: "m5",
    },
    {
      nome: "Luiza Viana.",
      funcao: "Desing",
      email: "luiza.viana24@nave.org.br",
      insta: "https://www.instagram.com/charajjk/",
      whatsapp: "https://wa.me/5567999999994",
      fotoClass: "m6",
    },
  ];

  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>MEMBROS DO STUDIO</h1>

      <div className={styles.layout}>
        <div className={styles.grid}>
          {membros.map((m, i) => (
            <div key={i} className={styles.card}>
              <div className={`${styles.foto} ${styles[m.fotoClass]}`}>
                <div className={styles.overlay}>
                  <div className={styles.icones}>
                    <a href={`mailto:${m.email}`} target="_blank" rel="noopener noreferrer">
                      <FaEnvelope />
                    </a>
                    <a href={m.insta} target="_blank" rel="noopener noreferrer">
                      <FaInstagram />
                    </a>
                    <a href={m.whatsapp} target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp />
                    </a>
                  </div>
                </div>
              </div>
              <p className={styles.nome}>{m.nome}</p>
              <p className={styles.funcao}>{m.funcao}</p>
            </div>
          ))}
        </div>

    
        <div className={styles.cardBege}>
          <div className={styles.fotoContato}></div>
          <div className={styles.contato}>
            <h2>CONTATO:</h2>
            <p>📧 michel.duarte@nave.org.br</p>
            <p>📸 @eh.yuo.art</p>
          </div>
        </div>
      </div>
    </section>
  );
}
