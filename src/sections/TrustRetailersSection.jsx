
import { useEffect, useState } from "react";

const TrustRetailersSection = () => {
  const cards = [
    {
      image: "/images/trust-retailers-card-1.png",
      alt: "Retailer using digital payment services at a shop",
      title: "Commission-Based Earning Opportunities",
      description:
        "Eligible transactions may qualify for commissions, as per applicable rates and terms, without buying stock or locking up your money.",
      isFirstCard: true,
    },
    {
      image: "/images/trusted-retailers-card-2.png",
      alt: "Created for real financial transactions",
    },
    {
      image: "/images/trusted-retailers-card-3.png",
      alt: "Timely settlements",
      title: "Timely settlements",
      description:
        "Get your earnings on a fixed schedule, with clear visibility in your wallet.",
      isThirdCard: true,
    },
    {
      image: "/images/trusted-retailers-card-4.png",
      alt: "Instant everything in one dashboard",
    },
    {
      image: "/images/trusted-retailers-card-5.png?v=2",
      alt: "Dedicated support",
      title: "Dedicated support",
      description:
        "Get help with your questions and service-related issues from our support team.",
      isFifthCard: true,
    },
    {
      image: "/images/trusted-retailers-card-6.jpeg",
      alt: "A growing partner network",
      title: "A growing partner network",
      description:
        "Join businesses already using our platform across both urban and rural India.",
    },
  ];

  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      const nextCount = width >= 1024 ? 3 : width >= 640 ? 2 : 1;

      setVisibleCount(nextCount);
      setCurrentIndex(cards.length - nextCount);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((index) => {
        const lastStart = cards.length - visibleCount;

        return index <= 0
          ? lastStart
          : Math.max(index - visibleCount, 0);
      });
    }, 4500);

    return () => window.clearInterval(interval);
  }, [visibleCount]);

  const trackWidth = `${(cards.length / visibleCount) * 100}%`;
  const cardWidth = `${100 / cards.length}%`;
  const translateX = `${(currentIndex * 100) / cards.length}%`;

  return (
    <section className="w-full overflow-hidden bg-white pt-0 pb-12 sm:pt-4 sm:pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto w-full max-w-[1537px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1250px]">

          {/* Section Heading */}
          <h2 className="max-w-[650px] font-['Inter'] text-[28px] font-semibold leading-[1.2] tracking-[-1px] text-black sm:text-[36px] lg:text-[36px]">
            Trusted by Retailers &
            <br />
            <span className="bg-gradient-to-r from-[#272E9C] via-[#A41B55] to-[#EF2042] bg-clip-text text-transparent">
              Distributors Across India
            </span>
          </h2>

          {/* Cards Carousel */}
          <div className="mt-8 overflow-hidden sm:mt-9 lg:mt-10">
            <div
              className="flex will-change-transform"
              style={{
                width: trackWidth,
                transform: `translateX(-${translateX})`,
                transition:
                  "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {cards.map((card) => (
                <div
                  key={card.image}
                  className="shrink-0 px-2 sm:px-2.5 lg:px-3"
                  style={{ flex: `0 0 ${cardWidth}` }}
                >
                  {card.isFirstCard ? (
                    <div className="relative flex aspect-[473/651] w-full flex-col overflow-hidden rounded-[16px] bg-[#8B0000]">

                      {/* Manually Written Text */}
                      <div className="relative z-10 flex-[0_0_40%] px-[7.5%] pt-[11%]">
                        <h3 className="font-['Inter'] text-[20px] font-normal leading-[1.2] tracking-[-0.02em] text-white sm:text-[23px] lg:text-[26px]">
                          {card.title}
                        </h3>

                        <p className="mt-3 max-w-[92%] font-['Inter'] text-[15px] font-normal leading-[1.4] tracking-[-0.01em] text-white sm:mt-3 sm:text-[17px] sm:leading-[1.45] lg:mt-3 lg:text-[19px]">
                          {card.description}
                        </p>
                      </div>

                      {/* Plain Retailer Image */}
                      <div className="min-h-0 flex-1 overflow-hidden">
                        <img
                          src={card.image}
                          alt={card.alt}
                          className="h-full w-full object-cover object-center"
                          draggable="false"
                        />
                      </div>
                    </div>

                  ) : card.isThirdCard ? (
                    <div className="relative w-full overflow-hidden rounded-[16px]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="block h-auto w-full"
                        draggable="false"
                      />

                      {/* Cover baked-in top text while keeping the rest of the image identical */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[39%]"
                        style={{
                          background:
                            "linear-gradient(90deg, #027D47 0%, #01703E 50%, #005D32 100%)",
                          maskImage:
                            "linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to bottom, black 0%, black 88%, transparent 100%)",
                        }}
                      />

                      <div className="absolute inset-x-0 top-0 z-10 px-[7.5%] pt-[10%]">
                        <h3 className="font-['Inter'] text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[22px] lg:text-[22px] xl:text-[26px]">
                          {card.title}
                        </h3>

                        <p className="mt-2.5 max-w-[94%] font-['Inter'] text-[14px] font-normal leading-[1.4] tracking-[-0.01em] text-white sm:text-[16px] lg:text-[15px] xl:text-[19px]">
                          {card.description}
                        </p>
                      </div>
                    </div>

                  ) : card.isFifthCard ? (
                    <div className="relative w-full overflow-hidden rounded-[16px]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="block h-auto w-full"
                        draggable="false"
                      />

                      <div className="absolute inset-x-0 top-0 z-10 px-[7.5%] pt-[10%]">
                        <h3 className="font-['Inter'] text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[22px] lg:text-[22px] xl:text-[26px]">
                          {card.title}
                        </h3>

                        <p className="mt-2.5 max-w-[94%] font-['Inter'] text-[14px] font-normal leading-[1.4] tracking-[-0.01em] text-white sm:text-[16px] lg:text-[15px] xl:text-[19px]">
                          {card.description}
                        </p>
                      </div>
                    </div>

                  ) : card.title ? (

                    /* Sixth Card - Existing Text Layout */
                    <div className="relative flex w-full aspect-[473/651] flex-col justify-between overflow-hidden rounded-[16px] bg-[#21066c]">

                      <div className="z-10 px-[7.5%] pt-[12.5%]">
                        <h3 className="font-['Inter'] text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[23px] lg:text-[26px]">
                          {card.title}
                        </h3>

                        <p className="mt-2 max-w-[92%] font-['Inter'] text-[15px] font-normal leading-[1.45] tracking-[-0.01em] text-white sm:mt-3 sm:max-w-[88%] sm:text-[17px] sm:leading-[1.5] lg:mt-2 lg:text-[19px]">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-auto w-full overflow-hidden">
                        <img
                          src={card.image}
                          alt={card.alt}
                          className="block h-auto w-full object-cover object-bottom"
                          draggable="false"
                        />
                      </div>
                    </div>

                  ) : (

                    /* Remaining Cards - Original Images Unchanged */
                    <div className="w-full overflow-hidden rounded-[16px]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="block h-auto w-full"
                        draggable="false"
                      />
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustRetailersSection;
