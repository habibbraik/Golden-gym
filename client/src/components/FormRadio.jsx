const FormRadio = ({type,name,defaultValue,onClick,placeholder,className}) => {
  return (
    <div >
     
      
    <input
       type={type}
       id={name}
       name={name}
       className={className}
       placeholder={placeholder}
       defaultValue={defaultValue || ''}
       onClick={onClick}
       required
      />
  </div>
  )
}

export default FormRadio
