export function BananaLeaves() {
  return (
    <>
      <div
        data-gsap="leaf-left"
        className="pointer-events-none absolute top-0 left-0 z-20 w-[30%] max-w-[235px] origin-top-left sm:w-[29%]"
        aria-hidden="true"
      >
        <img
          src="/images/banana-leaf.png"
          alt=""
          className="h-auto w-full select-none"
        />
      </div>

      <div
        data-gsap="leaf-right"
        className="pointer-events-none absolute top-0 right-0 z-20 w-[30%] max-w-[235px] origin-top-right sm:w-[29%]"
        aria-hidden="true"
      >
        <img
          src="/images/banana-leaf.png"
          alt=""
          className="h-auto w-full -scale-x-100 select-none"
        />
      </div>
    </>
  )
}
