
const tag =
  "inline-flex items-center justify-center text-center px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-[30px] inset-shadow-2xs shadow-lg";

function MinSkill() {
  return (
    <div className="h-full flex flex-col pt-20 md:pt-40">
      <div className="flex-1 min-h-0 flex flex-col gap-6">
        <h2 className="text-4xl text-center font-dancing">Hallo!</h2>

        <div className="grid w-full h-full grid-cols-4">
          <div className="col-span-1 hidden md:flex flex-col gap-10 items-end">
            <span className={`${tag} rotate-10`}>Product Design</span>
            <span className={`${tag} -rotate-10`}>UX Design</span>
            <span className={`${tag} rotate-10`}>Frontend Development</span>
          </div>

          <div className="col-span-4 md:col-span-2 flex md:mt-10 h-full">
            <p className="text-2xl md:text-4xl font-corthia text-gray-800 text-center">
              Focused on blending solid engineering, thoughtful design, and
              user-centric thinking to build scalable, intuitive, and
              high-performance web applications that solve real-world problems.
            </p>
          </div>

          <div className="col-span-1 hidden md:flex flex-col gap-10">
            <span className={`${tag} -rotate-10 w-[50%]`}>
              Design System Architecture
            </span>
            <span className={`${tag} rotate-10 w-[50%]`}>
              Build end-to-end Product
            </span>
            <span className={`${tag} -rotate-10 w-[50%]`}>
              Performance Optimization
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinSkill;