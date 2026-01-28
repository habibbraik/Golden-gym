// eslint-disable-next-line react/prop-types
const FormRowNo= ({type,name,defaultValue,onChange,onClick,placeholder,className,min,max,accept}) => {
    return (
      <div >


      <input
         type={type}
         id={name}
         name={name}
         min={min}
         max={max}
         accept={accept}
         className={className}
         placeholder={placeholder}
         defaultValue={defaultValue || ''}
         onChange={onChange}
         onClick={onClick}
        />
    </div>
    )
  }

  export default FormRowNo
