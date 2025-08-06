"use client";

import styles from "./page.module.css";
import BurgerMenu from "./components/shared/BurgerMenu/BurgerMenu";
// import BurgerButtons from "./components/shared/BurgerButtons/BurgerButtons";

// import { usePathname } from "next/navigation";

import BoxComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/box";
// import PalletComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/pallet";
// import ProductsComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/product";
// import { useEffect, useState } from "react";
// import Search from "./components/shared/Search/Search";

export default function Home() {
  // const pathname = usePathname();

  // const [activeComponent, setActiveComponent] = useState<React.ReactNode>(null);

  // useEffect(() => {
  //   let component = null;

  //   if (pathname.includes("/search")) {
  //     component = <Search />;
  //   } else if (pathname.includes("/products")) {
  //     component = <ProductsComponent />;
  //   } else if (pathname.includes("/boxes")) {
  //     component = <BoxComponent />;
  //   } else if (pathname.includes("/pallets")) {
  //     component = <PalletComponent />;
  //   } else {
  //     // Дефолтный компонент при заходе на корень
  //     component = <BoxComponent />;
  //   }

  //   setActiveComponent(component);
  // }, [pathname]);

  return (
    <div className={styles.container}>
      <BurgerMenu />

      {/* {activeComponent} */}
      <BoxComponent />

      {/* <BurgerButtons /> */}
    </div>
  );
}
