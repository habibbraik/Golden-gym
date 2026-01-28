
const Logo = ({className}) => {
  return (
    <div className="flex items-center cursor-pointer whitespace-nowrap flex-shrink-[0] space-x-2  pr-0 md:pr-4 lg:pr-0 select-none">
    <img className={className} src="/src/images/2.png" alt="" />
    {/* className="h-[50px] w-[50px]" */}
  </div>
  )
}

export default Logo
