"use client";

import BurgerMenu from "../components/shared/BurgerMenu/BurgerMenu";

import BoxComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/box";
import PalletComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/pallet";
import ProductsComponent from "@/app/components/Searchnfo/ProductTable/TestComponents/product";
import { useEffect, useState } from "react";

export default function ProductPage() {
  return (
    <div>
      <BurgerMenu />
      <ProductsComponent />
      {/* <BurgerButtons /> */}
    </div>
  );
}
