export function TemplePillars() {
  return (
    <>
      <div
        data-gsap="pillar-left"
        className="pointer-events-none absolute top-[14%] bottom-0 left-0 z-10 w-[10%] max-w-[82px] opacity-90 sm:w-[11%]"
        aria-hidden="true"
      >
        <img
          src="/images/pillar.png"
          alt=""
          className="h-full w-full object-cover object-left-top select-none"
        />
      </div>

      <div
        data-gsap="pillar-right"
        className="pointer-events-none absolute top-[14%] right-0 bottom-0 z-10 w-[10%] max-w-[82px] opacity-90 sm:w-[11%]"
        aria-hidden="true"
      >
        <img
          src="/images/pillar.png"
          alt=""
          className="h-full w-full -scale-x-100 object-cover object-left-top select-none"
        />
      </div>
    </>
  )
}
