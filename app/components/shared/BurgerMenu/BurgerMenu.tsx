// import { useState, useEffect, ChangeEvent } from "react";
// import styles from "./BurgerMenu.module.css";

// import Link from "next/link";
// import { AlignJustify, X } from "lucide-react";

// const BurgerMenu = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   const closeMenu = () => {
//     setIsOpen(false);
//   };

//   // Блокировка скролла при открытом меню
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "visible";
//     }

//     return () => {
//       document.body.style.overflow = "visible";
//     };
//   }, [isOpen]);

//   return (
//     <div className={styles.wrapperburger}>
//       {/* Кнопка бургера */}
//       <div
//         className={`${styles.burger} ${isOpen ? styles.active : ""}`}
//         onClick={toggleMenu}
//       >
//         {isOpen ? <X /> : <AlignJustify />}
//       </div>

//       {/* Меню */}
//       <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
//         <Link href="/search" className={styles.menu}>
//           Поиск
//         </Link>
//         <Link href="/" className={styles.menu}>
//           Главная
//         </Link>
//         <div className={styles.menu}>Коробки</div>
//         <div className={styles.menu}>Продукты</div>
//         <div className={styles.menu}>Паллеты</div>
//       </nav>

//       {/* Оверлей */}
//       {isOpen && <div className={styles.overlay} onClick={closeMenu} />}
//     </div>
//   );
// };

// export default BurgerMenu;

// import { useState, useEffect } from "react";
// import styles from "./BurgerMenu.module.css";
// import { AlignJustify, X } from "lucide-react";

// import Link from "next/link";

// const BurgerMenu = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);
//   const closeMenu = () => setIsOpen(false);

//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "visible";
//     return () => {
//       document.body.style.overflow = "visible";
//     };
//   }, [isOpen]);

//   return (
//     <div className={styles.wrapper}>
//       {/* Кнопка бургера (слева) */}
//       <button className={styles.burgerButton} onClick={toggleMenu}>
//         {isOpen ? <X size={24} /> : <AlignJustify size={24} />}
//       </button>

//       {/* Меню, раскрывающееся слева-направо */}
//       <div className={`${styles.menuContainer} ${isOpen ? styles.open : ""}`}>
//         <nav className={styles.menu}>
//           <ul>
//             <li>
//               <Link href="/search" onClick={closeMenu}>
//                 Поиск
//               </Link>
//             </li>
//             <li>
//               <Link href="/boxes" onClick={closeMenu}>
//                 Коробки
//               </Link>
//             </li>
//             <li>
//               <Link href="/products" onClick={closeMenu}>
//                 Продукты
//               </Link>
//             </li>
//             <li>
//               <Link href="/pallets" onClick={closeMenu}>
//                 Паллеты
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </div>

//       {/* Оверлей */}
//       {isOpen && <div className={styles.overlay} onClick={closeMenu} />}
//     </div>
//   );
// };

// export default BurgerMenu;

import { useState, useEffect } from "react";
import styles from "./BurgerMenu.module.css";
import { AlignJustify, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "visible";
    return () => {
      document.body.style.overflow = "visible";
    };
  }, [isOpen]);

  // Функция для проверки активного пути
  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <div className={styles.wrapper}>
      {/* Кнопка бургера (слева) */}
      <button className={styles.burgerButton} onClick={toggleMenu}>
        {isOpen ? <X size={24} /> : <AlignJustify size={24} />}
      </button>

      {/* Меню, раскрывающееся слева-направо */}
      <div className={`${styles.menuContainer} ${isOpen ? styles.open : ""}`}>
        <nav className={styles.menu}>
          <ul>
            <li>
              <Link
                href="/search"
                onClick={closeMenu}
                className={isActive("/search") ? styles.disabledLink : ""}
                aria-disabled={isActive("/search")}
                tabIndex={isActive("/search") ? -1 : undefined}
              >
                Поиск
              </Link>
            </li>
            <li>
              <Link
                href="/boxes"
                onClick={closeMenu}
                className={isActive("/boxes") ? styles.disabledLink : ""}
                aria-disabled={isActive("/boxes")}
                tabIndex={isActive("/boxes") ? -1 : undefined}
              >
                Коробки
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                onClick={closeMenu}
                className={isActive("/products") ? styles.disabledLink : ""}
                aria-disabled={isActive("/products")}
                tabIndex={isActive("/products") ? -1 : undefined}
              >
                Продукты
              </Link>
            </li>
            <li>
              <Link
                href="/pallets"
                onClick={closeMenu}
                className={isActive("/pallets") ? styles.disabledLink : ""}
                aria-disabled={isActive("/pallets")}
                tabIndex={isActive("/pallets") ? -1 : undefined}
              >
                Паллеты
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Оверлей */}
      {isOpen && <div className={styles.overlay} onClick={closeMenu} />}
    </div>
  );
};

export default BurgerMenu;
function NextRouter() {
  throw new Error("Function not implemented.");
}
