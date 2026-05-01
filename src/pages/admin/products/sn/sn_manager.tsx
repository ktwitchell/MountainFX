import { useEffect, useState } from 'react';
import {
        collection, 
        addDoc, 
        getDocs, 
        getDoc, 
        doc, 
        updateDoc, 
        deleteDoc, 
        serverTimestamp,
     
        
    } from 'firebase/firestore';
import type { DocumentData, QuerySnapshot, CollectionReference } from 'firebase/firestore'; // Use 'type' for compile-time only imports

import {db} from '../../../../services/api/serviceFirestore';

export default function SNManager (){
    const [products, setProducts] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorResponse, setErrorResponse] = useState<any>(null);
    
    function genSerialNumber(productData:any){
        const SNDataAr = [
            productData['product_code'],
            productData['version_code'],
            productData['version_number'],
            productData['version_sub_number'],
            productData['prod_date_year']+productData['prod_date_quarter'],
            productData['prod_number']
        ]

        return SNDataAr.join('-');

    }

    useEffect(() => {
        const getAllProducts = async() => {
            try {
                const productsCollectionRef: CollectionReference<DocumentData> = collection(db, 'products');
                const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(productsCollectionRef);
                const productList = querySnapshot.docs.map((doc) => {
                    const data = doc.data();
                    return {
                         id: doc.id,
                        sn: genSerialNumber(data)
                    }

                   
                    
                })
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
        <div className="section">
            <h1>S/N Manager</h1>
        <p>{JSON.stringify(products)}</p>
        </div>
    )
}
