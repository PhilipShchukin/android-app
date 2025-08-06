"use client";

import ProductTableContent from "@/app/components/Searchnfo/ProductTable/ProductTableContent";

import React from "react";
import "../../../Searchnfo/ProductTable/productTable.css";

import { useSelector } from "react-redux";

import { RootState } from "@/app/store/store";

export default function ProductsComponent() {
  const { boxResponce, allBoxes, selectedBoxNumber } = useSelector(
    (state: RootState) => state.DBWork
  );
  console.log(boxResponce, "boxResponce");
  return (
    <>
      <div className="tab-content">
        <ProductTableContent
          boxResponce={boxResponce}
          allBoxes={allBoxes}
          selectedBoxNumber={selectedBoxNumber}
        />
      </div>
    </>
  );
}
