import { useEffect, useState } from 'react';

import { ServiceSerialNumber } from './../../services/api/serviceSerialNumber';

import type { productDoc } from './../../services/api/serviceSerialNumber';

export interface InventoryItem {
    sn: string,
    product_code: 'EMP' | 'BBR' | '',
    qr_codes: string[],
    reg_timestamp: Date,
    version_code: 'P' | 'D' | 'V'
}
export const InventoryItemBlank: InventoryItem = {
    sn: '',
    product_code: '',
    qr_codes: [],
    reg_timestamp: new Date(),
    version_code: 'P'
}

export default function ProductInventory() {
    const [inventoryList, setProducts] = useState<productDoc[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorResponse, setErrorResponse] = useState<any>(null);

    useEffect(() => {
            const getAllProducts = async() => {
                try {
                    const productList = await ServiceSerialNumber.getProducts();
                    console.log(productList);
                    setProducts(productList);
                } catch (error) {
                    setErrorResponse('Failed to load products.');
                }finally{
                    setLoading(false);
                }
            }
            getAllProducts();
        }, []);


    if (loading) return <p>Loading users&hellip;</p>;
    if (errorResponse) return <p>Error: {errorResponse}</p>

    return (
        <table>
            <thead>
            <tr>
                <th>Serial Number</th>
                <th>Product Code</th>
                <th>Version Code</th>
            </tr>
            </thead>
            <tbody>
            {inventoryList.map((item, i) => (
                <tr key={i}>
                    <td className="font_mono align_C">{item.sn}</td>
                    <td>{item.sn_part.product_code}</td>
                    <td>{item.sn_part.version_code}</td>
                </tr>

            ))}
            </tbody>
        </table>

    )
}