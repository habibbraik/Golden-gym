const FormRowSelect = ({name,labelText,list,defaultValue='',onChange,className,placeholder}) => {
  return (
    <div >
    <label htmlFor={name} >
  
    </label>
    <select name={name} id={name}  placeholder={placeholder} className={className} defaultValue={defaultValue} onChange={onChange}>
      {Object.values(list).map((itemValue)=>{
        return <option key={itemValue}>{itemValue}</option>
      })}
    </select>
  </div>
  )
}

export default FormRowSelect
