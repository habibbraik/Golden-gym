import { FormRowSelect } from '../components'
import { JOB_STATUS } from '../utils/constants'
const SectionTitle = () => {
  return (
    <div className='flex justify-between items-center w-full px-8'>
      <h1 className="text-white font-sans text-[32px] font-black">Supplements store</h1>
      <div className='w-[15%]'>
      <FormRowSelect  placeholder='sort by'  name='jobStatus' list={['sort by',...Object.values(JOB_STATUS)]} defaultValue=''  />
      </div>
    </div>
)
}
export default SectionTitle
