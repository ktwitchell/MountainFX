export default function SelectSet({fieldname, label, options, value, handler}: { fieldname:string; label:string; options:any[], value:string, handler?: (event: React.ChangeEvent<HTMLSelectElement>) => void; }) {

    return (
        <div className='inputSet'>
            <label htmlFor={fieldname}>{label}</label>
            <select id={fieldname} name={fieldname} value={value} onChange={handler}>
                <option value=''></option>
                <hr/>
                {options.map((item, i) => (
                    <option key={i} value={item.code}>{item.code} - {item.description}</option>
                ))}  
            </select>
        </div>
    )
}