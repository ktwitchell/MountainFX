export default function InputSet({fieldname, label, type, value='', readonly = false, handler}: { fieldname:string; label:string; type:string; value?:string, readonly?:boolean, handler?: (event: React.ChangeEvent<HTMLInputElement>) => void; }) {

    return (
        <div className='inputSet'>
            <label htmlFor={fieldname}>{label}</label>
            {!readonly ? (
                <input id={fieldname} type={type} name={fieldname} value={value} onChange={handler} />
            ) : (
                <input id={fieldname} type={type} name={fieldname} value={value} readOnly />
            )}
        </div>
    )
}