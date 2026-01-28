// eslint-disable-next-line react/prop-types
const FormRowRange = ({type,name,defaultValue,onChange,placeholder,className,min,max}) => {
    return (
      <div >
        
      <input
         type={type}
         id={name}
         name={name}
         min={min}
         max={max}
         className={className}
         placeholder={placeholder}
         defaultValue={defaultValue || ''}
         onChange={onChange}
         required
        />
        <div className="flex justify-between">
         <label htmlFor={name} className="text-[#6FC6D3]  text-xs p-2  border-[2px] rounded-sm border-[#6FC6D3]  ">
  {min}
      </label>
      <label htmlFor={name} className="text-[#6FC6D3] p-2  text-xs  border-[2px] rounded-sm border-[#6FC6D3]">
  {max}
      </label>
      </div>  
    </div>
    )
  }
  
  export default FormRowRange
  