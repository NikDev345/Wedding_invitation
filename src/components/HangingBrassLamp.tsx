export function HangingBrassLamp() {
  return (
    <>
      <div
        data-gsap="brass-lamp-left"
        className="pointer-events-none absolute top-0 left-[12%] z-30 w-[11%] max-w-[86px] origin-top sm:left-[14%] sm:w-[10%]"
        aria-hidden="true"
      >
        <img
          src="/images/lamp.png"
          alt=""
          className="h-auto w-full select-none"
        />
      </div>

      <div
        data-gsap="brass-lamp-right"
        className="pointer-events-none absolute top-0 right-[12%] z-30 w-[11%] max-w-[86px] origin-top sm:right-[14%] sm:w-[10%]"
        aria-hidden="true"
      >
        <img
          src="/images/lamp.png"
          alt=""
          className="h-auto w-full -scale-x-100 select-none"
        />
      </div>
    </>
  )
}
