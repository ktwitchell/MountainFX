import { QRCodeSVG } from 'qrcode.react';
import InputSet from './../../../../components/ui/forms/input_set';
import SelectSet from './../../../../components/ui/forms/select_set';
import InputButton from './../../../../components/ui/forms/input_button';
import { useEffect, useState } from 'react';
import { ServiceSerialNumber } from './../../../../services/api/serviceSerialNumber';
import type { productDoc } from './../../../../services/api/serviceSerialNumber';
import ProductInventory from './../../../../components/admin/ProductInventory';


interface RegistrationFormValues {
    product_code: string,
    version_code: string,
    serial_number: string,
    general_serial_number: string,
    product_serial_number: string
}

const initRegistrationFormValues: RegistrationFormValues = {
    product_code: '',
    version_code: '',
    serial_number: '',
    general_serial_number: '',
    product_serial_number: ''
}
const productCodes = [
    { code: 'EMP', description: 'Empire' },
    { code: 'BBR', description: 'BackBreaker' }
]
const versionCodes = [
    { code: 'P', description: 'Prototype' },
    { code: 'D', description: 'Demo' },
    { code: 'V', description: 'Production' }
]

const RegisterPedal: React.FC = () => {

    const [formData, setFormData] = useState<RegistrationFormValues>(initRegistrationFormValues)
    const [isLoading, setIsLoading] = useState(false);
    const [regProduct, setRegProduct] = useState<productDoc | null>(null);
    const [regProducts, setRegProducts] = useState<productDoc[]>([]);







    useEffect(() => {


        console.log('Some Effect');
        const loadData = async () => {
            console.log('loading data');
            const { product_code, version_code } = formData;

            // Only fetch if the field has a value
            if (!product_code || !version_code) {
                setFormData((prevData) => ({
                    ...prevData,
                    serial_number: '',
                    general_serial_number: '',
                    product_serial_number: '',
                }));
                console.log('product/version', product_code + '-' + version_code);
                return;
            }
            setIsLoading(true);

            const lastGeneralSerialNumber = await ServiceSerialNumber.getLastGeneralSerialNumber(formData.version_code);
            const lastProductSerialNumber = await ServiceSerialNumber.getLastProductSerialNumber(formData.product_code, formData.version_code);

            console.log(lastGeneralSerialNumber, ServiceSerialNumber.getNextSerialNumber(lastGeneralSerialNumber));
            console.log(lastProductSerialNumber, ServiceSerialNumber.getNextSerialNumber(lastProductSerialNumber));

            const nextGeneralSerialNumber = ServiceSerialNumber.getNextSerialNumber(lastGeneralSerialNumber);
            const nextProductSerialNumber = ServiceSerialNumber.getNextSerialNumber(lastProductSerialNumber);

            setFormData((prevData) => ({
                ...prevData,
                serial_number: `${formData.version_code}-${nextGeneralSerialNumber}-${formData.product_code}-${nextProductSerialNumber}`,
                general_serial_number: nextGeneralSerialNumber,
                product_serial_number: nextProductSerialNumber
            }));


        };
        const handler = setTimeout(() => {
            console.log('running effect');
            loadData();
        }, 500);

        return () => {
            console.log('clearing effect');
            clearTimeout(handler);
        };


    }, [formData.product_code, formData.version_code]);

    const Handler_FormChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {

        const { name, value } = e.target;
        console.log(name, value);
        setFormData((prevData) => (
            {
                ...prevData,
                [name]: value,
            }));
    }
    const Handler_FormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form Data', formData);
        const generalSerivceNumberRef = await ServiceSerialNumber.updateLastGeneralSerialNumber(formData.general_serial_number, formData.version_code);
        const productSerivceNumberRef = await ServiceSerialNumber.updateLastProductSerialNumber(formData.product_serial_number, formData.product_code, formData.version_code);

        const productObj = await ServiceSerialNumber.addProduct(formData.general_serial_number, formData.product_serial_number, formData.product_code, formData.version_code)

        console.log(generalSerivceNumberRef);
        console.log(productSerivceNumberRef);
        console.log(productObj);
        setRegProducts([...regProducts, productObj]);
        setFormData(initRegistrationFormValues);

    }



    return (
        <>
            <div className="section">
                <h1 className="title">Serial Number Registsration</h1>
                <div>
                    <form className="form" onSubmit={Handler_FormSubmit}>
                        {/* <InputSet fieldname='sn_prefix' label='Prefix' type='text' value='MFX' readonly={true} />
               <InputSet fieldname='sn_product_code' label='Product Code' type='text'/>
               <InputSet fieldname='sn_version_code' label='Version Code' type='text'/>
               <InputSet fieldname='sn_version_number' label='Version Number' type='text'/>
               <InputSet fieldname='sn_version_sub_number' label='Version Sub Number' type='text'/>
               <InputSet fieldname='sn_prod_date_year' label='Production Date - Year' type='text'/>
               <InputSet fieldname='sn_prod_date_quarter' label='Production Date - Quarter' type='text'/>
               <InputSet fieldname='sn_product_number' label='Production Date - Quarter' type='text'/> */}
                        {/* <InputSet fieldname='product_code' label='Product Code' type='text' value={formData.product_code} handler={Handler_FormChange} /> */}
                        <SelectSet fieldname="product_code" label="Product Code" options={productCodes} handler={Handler_FormChange} value={formData.product_code}/>
                        <SelectSet fieldname="version_code" label="Version Code" options={versionCodes} handler={Handler_FormChange} value={formData.version_code} />
                        <InputSet fieldname='serial_number' label='Serial Number' type='text' value={formData.serial_number} readonly={true} />
                        <div className="ctrlSet"><InputButton type="submit" value="Register Serial Number" /></div>
                    </form>

                </div>
                <div className="regSessionList">
                    {regProducts.map((regItem) => (
                        <div className="regProduct">
                            <div className="label">
                                <QRCodeSVG className="qr_code" value={`https://mountaineffects.com/?qr=${regItem.qr_codes[0]}`} />
                                <div className="sn">{regItem.sn}</div>
                            </div>
                        </div>
                    ))}
                </div>



            </div>
            <div className="section">
                <ProductInventory />
            </div>
        </>
    )
}

export default RegisterPedal;