"use client";
import { useRef, useEffect } from "react";
import styles from "../../styles/Catalogo.module.css";

export default function CatalogPage() {
  const items = [
    { className: styles.img1, text: "trabalho de projeto lugares" },
    { className: styles.img2, text: "artes feitas em tempo livre" },
    { className: styles.img3, text: "estudo de personagens" },
    { className: styles.img4, text: "pintura digital" },
    { className: styles.img5, text: "Game desenvolvido pelo programador Matheus Cabral" },
    { className: styles.img6, text: "ilustração" },
    { className: styles.img7, text: "ilustração" },
  ];

  const wrapperRef = useRef(null);
  const CARDS_PER_CLICK = 2;

  useEffect(() => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollLeft = 0;
    }
  }, []);

  const handlePrev = () => {
    const wrapper = wrapperRef.current;
    if (wrapper) {
      const card = wrapper.querySelector(`.${styles.card}`);
      const gap = parseInt(getComputedStyle(wrapper).gap) || 0;
      wrapper.scrollBy({
        left: -(card.offsetWidth + gap) * CARDS_PER_CLICK,
        behavior: "smooth",
      });
    }
  };

  const handleNext = () => {
    const wrapper = wrapperRef.current;
    if (wrapper) {
      const card = wrapper.querySelector(`.${styles.card}`);
      const gap = parseInt(getComputedStyle(wrapper).gap) || 0;
      wrapper.scrollBy({
        left: (card.offsetWidth + gap) * CARDS_PER_CLICK,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>★ CATALOGO ★</h1>

      <div className={styles.carousel}>
        
        <button
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={handlePrev}
          aria-label="Anterior"
        />

        <div className={styles.itemsWrapper} ref={wrapperRef}>
          <div className={styles.items}>
            {items.map((item, i) => (
              <div key={i} className={styles.card}>
                <div className={`${styles.image} ${item.className}`} />
                <p className={styles.caption}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        
        <button
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={handleNext}
          aria-label="Próximo"
        />
      </div>
    </div>
  );
}
