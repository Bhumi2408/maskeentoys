"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { OPEN_POPUP_EVENT } from "./EnquiryPopup";

const labelColors = ["#A277B8", "#DF6D9E", "#8FA83C", "#79C6EC"];

// categories: [{ title, products }] — har category apni heading ke saath alag line me dikhti hai
// enableProductActions: image pe click se bada dikhe, naam pe click se enquiry popup khule
export default function ProductGrid({ products, categories, enableProductActions = false }) {
  const dialogRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const ImageFrame = enableProductActions ? "button" : "div";
  const ProductLabel = enableProductActions ? "button" : "div";
  const groups = categories ?? [{ products }];

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1700px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 flex flex-col gap-12 sm:gap-14 lg:gap-16">
        {groups.map((group, groupIndex) => (
          <div key={groupIndex}>
            {group.title && (
              <h2 className="mb-6 sm:mb-8 flex items-center gap-3 font-capriola text-[#21324A] text-xl sm:text-2xl md:text-[28px] leading-tight">
                <span className="w-1.5 self-stretch rounded-full bg-[#F15D87] shrink-0" />
                {group.title}
              </h2>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {group.products.map((item, index) => (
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
                    {...(enableProductActions && {
                      type: "button",
                      "aria-haspopup": "dialog",
                      onClick: () => window.dispatchEvent(new Event(OPEN_POPUP_EVENT)),
                    })}
                    className="mt-3 sm:mt-4 block w-full rounded-[8px] sm:rounded-[10px] py-2.5 sm:py-3 text-center"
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
        ))}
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
