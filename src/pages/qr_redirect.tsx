import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import type { productDoc as type_product, qrCodeAliasDoc as type_qrcode_alias } from '../services/api/serviceSerialNumber';
import { ServiceSerialNumber } from '../services/api/serviceSerialNumber';

function QRRedirect(){
    const {qr_code_alias} = useParams();
    const [aliasData, setAliasData] = useState<type_qrcode_alias | null>();
    const [isLoading, setIsLoading] = useState(true);
    const [hasErrored, setHasErrored] = useState(false);
    const [errorResponse, setErrorResponse] = useState<any>(null);
    const [productData, setProductData] = useState<type_product | null>(null);
    
    useEffect(() => {
        console.log(qr_code_alias)
        if(qr_code_alias){
            const getQRCodeAlias = async() => {
           
                try {
                    const qrCodeAliasDoc: type_qrcode_alias = await ServiceSerialNumber.getQRCodeAlias(qr_code_alias);
                    console.log(qrCodeAliasDoc);
                    setAliasData(qrCodeAliasDoc);
                } catch (error) {
                    console.error('Error fetching QR code alias:', error);
                }
            }
            getQRCodeAlias();
        }
    }, [qr_code_alias]);
    useEffect(() => {
        console.log(aliasData?.product_id)
        if(aliasData){
            const getProduct = async() => {
           
                try {
                    const productDoc: type_product = await ServiceSerialNumber.getProduct(aliasData.product_id);
                    setProductData(productDoc);
                } catch (error) {
                    console.error('Error fetching QR code alias:', error);
                }
            }
            getProduct();
        }


        

     }, [aliasData]);

   
    //if(hasErrored) return <div className="section">An error has occured.</div>;
    //if(isLoading) return <div className="section">Loading&hellip;</div>;
    
    return (
       <div className="section">
            QR Code Alias: {qr_code_alias}
            <br/>
            Product ID: {aliasData?.product_id}
            <br/>
            Product S/N: {productData?.sn}
            <a href={`https://docs.google.com/forms/d/e/1FAIpQLSdPhT_x1wA1dNj0wiKqLXQZ5QGxQ9fWkWr5ZBp6v6tnZ5Cjcg/viewform?usp=pp_url&entry.1438666919=${productData?.sn}&entry.890723699=Test-FirstName&entry.1062802158=Test-LastName`} target="_blank" rel="noopener noreferrer">
                Fill Out Form
            </a>
       </div>
       
    )
}

export default QRRedirect;