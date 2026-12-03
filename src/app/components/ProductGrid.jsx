"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { X } from "lucide-react";

const labelColors = ["#A277B8", "#DF6D9E", "#8FA83C", "#79C6EC"];

export default function ProductGrid({ products, enableProductActions = false }) {
  const dialogRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const ImageFrame = enableProductActions ? "button" : "div";
  const ProductLabel = enableProductActions ? Link : "div";

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1700px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {products.map((item, index) => (
            <div
              key={index}
              className="rounded-[16px] sm:rounded-[20px] border-2 border-dashed border-[#F3B9C4] bg-[#FDEEF1] p-3 sm:p-4"
            >
              <ImageFrame
                className={`relative block w-full aspect-[4/3] rounded-[10px] sm:rounded-[14px] overflow-hidden ${enableProductActions ? "cursor-zoom-in" : ""}`}
                {...(enableProductActions && {
                  type: "button",
                  "aria-label": `Enlarge image of ${item.title}`,
                  "aria-haspopup": "dialog",
                  onClick: () => {
                    setSelectedProduct(item);
                    dialogRef.current.showModal();
                  },
                })}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  className="object-contain"
                />
              </ImageFrame>

              <ProductLabel
                {...(enableProductActions && { href: "/contact" })}
                className="mt-3 sm:mt-4 block rounded-[8px] sm:rounded-[10px] py-2.5 sm:py-3 text-center"
                style={{
                  backgroundColor: labelColors[index % labelColors.length],
                }}
              >
                <span className={`text-white font-bold font-capriola text-xs sm:text-sm md:text-base tracking-wide ${enableProductActions ? "hover:underline" : ""}`}>
                  {item.title}
                </span>
              </ProductLabel>
            </div>
          ))}
        </div>
      </div>
      {enableProductActions && (
        <dialog
          ref={dialogRef}
          aria-label={selectedProduct?.title ?? "Product image"}
          onClose={() => setSelectedProduct(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-[20px] bg-white backdrop:bg-black/75"
        >
          <div className="relative h-[min(75dvh,48rem)]">
            {selectedProduct && (
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain p-4"
              />
            )}
            <button
              type="button"
              aria-label="Close image"
              onClick={() => dialogRef.current.close()}
              className="absolute top-3 right-3 rounded-full bg-[#FDEEF1] p-2 text-[#1a1a1a] hover:bg-[#F3B9C4]"
            >
              <X size={22} />
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
