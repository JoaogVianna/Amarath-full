import styles from "../styles/Navbar.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <div className={styles.left}>
          <button className={styles.menuBtn}>⋮</button>

          <div className={styles.logo}>
            <Link href="/">
              <Image
                src="/imagens/logo.png"
                alt="Amarath logo"
                width={130}
                height={50}
                priority
              />
            </Link>
          </div>

          <div className={styles.divider}></div>
        </div>

        <nav className={styles.navLinks}>
          <div className={styles.dropdown}>
            <button className={`${styles.dropbtn} ${styles.menuText}`}>Novos ▾</button>
            <div className={styles.dropdownContent}>
              <Link href="#">Atualizações</Link>
              <Link href="#">Lançamentos</Link>
            </div>
          </div>

          <div className={styles.dropdown}>
            <button className={`${styles.dropbtn} ${styles.menuText}`}>Jogos ▾</button>
            <div className={styles.dropdownContent}>
              <Link href="/catalogo">Catálogo</Link>
            </div>
          </div>

          <div className={styles.dropdown}>
            <button className={`${styles.dropbtn} ${styles.menuText}`}>Empresa ▾</button>
            <div className={styles.dropdownContent}>
              <Link href="/membros">Equipe</Link>             
            </div>
          </div>

          <div className={styles.dropdown}>
            <button className={`${styles.dropbtn} ${styles.menuText}`}>Apoiar ▾</button>
            <div className={styles.dropdownContent}>
              <Link href="#">Doe</Link>
              <Link href="#">Contato</Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
