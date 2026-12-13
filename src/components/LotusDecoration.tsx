export function LotusDecoration() {
  return (
    <>
      <div
        data-gsap="lotus-left"
        className="pointer-events-none absolute bottom-3 left-3 z-20 w-[20%] max-w-[155px] origin-bottom-left sm:bottom-4 sm:left-4 sm:w-[18%]"
        aria-hidden="true"
      >
        <img
          src="/images/lotus.png"
          alt=""
          className="h-auto w-full -scale-x-100 select-none"
        />
      </div>

      <div
        data-gsap="lotus-right"
        className="pointer-events-none absolute right-3 bottom-3 z-20 w-[22%] max-w-[175px] origin-bottom-right sm:right-4 sm:bottom-4 sm:w-[20%]"
        aria-hidden="true"
      >
        <img
          src="/images/lotus.png"
          alt=""
          className="h-auto w-full select-none"
        />
      </div>
    </>
  )
}
