import { BsStarFill, BsStarHalf, BsStar } from 'react-icons/bs'
const Stars = ({ averageRating }) => {
  const tempStars = Array.from({ length: 5 }, (_, index) => {
    const number = index + 0.5
    return (
      <span className='py-4'   key={index}>
        {averageRating> number ? (
          <BsStarFill className='text-[#6FC6D3] text-2xl md:text-xl lg:text-2xl' />
        ) : averageRating > index ? (
          <BsStarHalf className='text-[#6FC6D3] text-2xl md:text-xl lg:text-2xl' />
        ) : (
          <BsStar className='text-[#6FC6D3] text-2xl md:text-xl lg:text-2xl' />
        )}
      </span>
    )
  })
  return (
    <div className='flex items-center  gap-x-2'>
      <div className='flex items-center gap-x-1'>{tempStars}</div>
      <h2 className='text-[#6FC6D3] text-semibold text-xl'>({ averageRating % 1 !== 0 ? averageRating.toFixed(1) : averageRating })</h2>
    </div>
  )
}


export default Stars
