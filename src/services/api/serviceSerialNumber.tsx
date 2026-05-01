import {
        collection, 
        addDoc, 
        getDocs, 
        getDoc,
        setDoc, 
        doc, 
        updateDoc, 
        deleteDoc, 
        serverTimestamp,
        query,
        limit,
        orderBy,
        where,
        arrayUnion

        
    } from 'firebase/firestore';
import type { 
    DocumentData,
    DocumentSnapshot,
    QuerySnapshot, CollectionReference, DocumentReference, 
    WithFieldValue} from 'firebase/firestore'; // Use 'type' for compile-time only imports

import {db} from './serviceFirestore';

export interface snDoc  {
    product_code?: string;
    version_code: string;
    reg_timestamp: Date; 
    sn: string;
}

export interface productDoc  {
    sn: string; 
    reg_timestamp: Date | string;
    sn_part: {
        product_code: string;
        version_code: string;
        general: string;
        product: string;
    }
    qr_codes: string[];
    
}

export interface qrCodeAliasDoc {
    product_id:string;
    reg_timestamp: Date | string;
}




export const ServiceSerialNumber = {
    getProducts: async (timestamp_after?:Date): Promise<productDoc[]> => {
        const collectionName = 'products';
        try {
                const collectionRef = collection(db, collectionName);
                const constraints = [orderBy("reg_timestamp","desc")];

                if (timestamp_after) {
                    constraints.unshift(where("reg_timestamp", ">", timestamp_after));
                }

                const q = query(collectionRef, ...constraints);
                const querySnapShot: QuerySnapshot<DocumentData> = await getDocs(q);

                if (querySnapShot.empty) {
                    console.warn(`ServiceSerialNumber.getProducts: no docs in 'collectionName' collection`);
                    return [];
                }

                const productAr: productDoc[] = querySnapShot.docs.map((doc: DocumentData) => ({
                    ...(doc.data() as productDoc), 
                    }));
              
                return productAr;

        } catch (error) {
            throw error;
        }
    },
    getLastGeneralSerialNumber: async (version_code:string): Promise<string> => {
        try {
                const collectionName = 'sn_general';
                const docId = `${version_code}`;
                const docRef: DocumentReference = doc(db, collectionName, docId);
                const docSnap: DocumentSnapshot = await getDoc(docRef);
                
            
                if (docSnap.exists()) {
                    //Retrun SN from existing record
                    const docData: snDoc = docSnap.data() as snDoc;
                    const sn: string = docData.sn;
                    return sn;
                }else{
                    //Return SN '0000' and create record
                    const sn_init = '0000';
                    await ServiceSerialNumber.setGeneralSerialNumber(sn_init,version_code);
                    return sn_init;
                }
        } catch (error) {
            throw error;
        }
    },
    getLastProductSerialNumber: async (product_code:string, version_code:string): Promise<string> => {
        try {
                const collectionName = 'sn_product';
                const docId = `${product_code}-${version_code}`;
                const docRef: DocumentReference = doc(db, collectionName, docId);
                const docSnap: DocumentSnapshot = await getDoc(docRef);
                
            
                if (docSnap.exists()) {
                    //Retrun SN from existing record
                    const docData: snDoc = docSnap.data() as snDoc;
                    const sn: string = docData.sn;
                    return sn;
                }else{
                    //Return SN '0000' and create record
                    const sn_init = '0000';
                    await ServiceSerialNumber.setProductSerialNumber(sn_init ,product_code, version_code);
                    return sn_init;
                }


        } catch (error) {
            throw error;
        }
    },

    getNextSerialNumber: (lastSerialNumber:string) => {
        const sn_o = parseInt(lastSerialNumber, 10);
        const sn_n = sn_o + 1
        const sn_n_str = sn_n.toString().padStart(4, '0');
        return sn_n_str;
    },
    setGeneralSerialNumber:async (sn:string, version_code:string): Promise<DocumentReference> => {
        const collectionName = 'sn_general';
        const docId = `${version_code}`
        const docRef: DocumentReference = doc(db, collectionName, docId);

        const docData: Partial<WithFieldValue<snDoc>> = {
            sn,
            version_code,
            'reg_timestamp': serverTimestamp()
        }
        await setDoc(docRef, docData);
        return docRef;
    },
    updateLastGeneralSerialNumber:async (sn:string, version_code:string): Promise<DocumentReference> => {
       const collectionName = 'sn_general';
        const docId = `${version_code}`
        const docRef: DocumentReference = doc(db, collectionName, docId);
        const docUpdateData: Partial<WithFieldValue<snDoc>> = {
            sn,
            'reg_timestamp': serverTimestamp()
        }
        await updateDoc(docRef,docUpdateData);
        return docRef;
    },
    setProductSerialNumber:async (sn:string, product_code:string, version_code:string): Promise<DocumentReference> => {
        const collectionName = 'sn_product';
        const docId = `${product_code}-${version_code}`
        const docRef: DocumentReference = doc(db, collectionName, docId);

        const docData: Partial<WithFieldValue<snDoc>> = {
            sn,
            version_code,
            product_code,
            'reg_timestamp': serverTimestamp()
        }
        await setDoc(docRef, docData);
        return docRef;
    },
    updateLastProductSerialNumber:async (sn:string, product_code:string, version_code:string): Promise<DocumentReference> => {
       const collectionName = 'sn_product';
       const docId = `${product_code}-${version_code}`
        const docRef: DocumentReference = doc(db, collectionName, docId);
        const docUpdateData: Partial<WithFieldValue<snDoc>> = {
            sn,
            'reg_timestamp': serverTimestamp()
        }
        await updateDoc(docRef,docUpdateData);
        return docRef;
    },
    setProduct: async (gsn:string, psn:string, product_code:string, version_code:string): Promise<productDoc> => {
        const collectionName='products';
        const sn = `${version_code}-${gsn}-${product_code}-${psn}`
        const docId = sn;
        const docRef: DocumentReference = doc(db, collectionName, docId);
        const docData: productDoc = {
            reg_timestamp: new Date(),
            sn,
            sn_part: {
                general: gsn,
                product: psn,
                product_code,
                version_code,
            },
            qr_codes: []
        }
        await setDoc(docRef, docData);
        
        const qrCodeAliasDocRef = await ServiceSerialNumber.setQRCodeAlias(docRef.id);
        
        docData.qr_codes.push(qrCodeAliasDocRef.id);

        const updatedProductDocRef = await ServiceSerialNumber.updateProduct(docRef, {qr_codes: arrayUnion(qrCodeAliasDocRef.id)})
        console.log(updatedProductDocRef);
        return docData;
        
    },
    addProduct: async (gsn:string, psn:string, product_code:string, version_code:string): Promise<productDoc> => {
        const collectionName='products';
        const sn = `${version_code}-${gsn}-${product_code}-${psn}`
        const collectionRef: CollectionReference = collection(db, collectionName)
        const docData: productDoc = {
            reg_timestamp: new Date(),
            sn,
            sn_part: {
                general: gsn,
                product: psn,
                product_code,
                version_code,
            },
            qr_codes: []
        }
        const docRef = await addDoc(collectionRef, docData);
        
        const qrCodeAliasDocRef = await ServiceSerialNumber.setQRCodeAlias(docRef.id);
        
        docData.qr_codes.push(qrCodeAliasDocRef.id);

        const updatedProductDocRef = await ServiceSerialNumber.updateProduct(docRef, {qr_codes: arrayUnion(qrCodeAliasDocRef.id)})
        console.log(updatedProductDocRef);
        return docData;
        
    },
    getProduct: async (product_id:string): Promise<productDoc> => {
        const docRef = doc(db, 'products', product_id);
        const docSnap = await getDoc(docRef);
        if(docSnap.exists()){
            return docSnap.data() as productDoc;
        }else{
            throw new Error(`No product found for id: ${product_id}`);
        }
    },
    updateProduct: async (productDocRef:DocumentReference, dataObj:object): Promise<void> =>{
        //const docRef: DocumentReference<DocumentData> = doc(db, 'products', productDocRef.id);
        const updatedDocRef = await setDoc(productDocRef, dataObj, {merge:true});
        return updatedDocRef;
    },
    setQRCodeAlias: async (product_id:string): Promise<DocumentData> => {
        const QRCodeAliasCollectionRef: CollectionReference<DocumentData> = collection(db, 'qr_code_alias');
        const qrCodeAlias: qrCodeAliasDoc = {
            product_id,
            reg_timestamp: new Date(),
        }
        const docRef = await addDoc(QRCodeAliasCollectionRef, qrCodeAlias);
        console.log(docRef.id);
        return docRef;
        
    },
    getQRCodeAlias: async (alias:string): Promise<qrCodeAliasDoc> => {
        const docRef = doc(db, 'qr_code_alias', alias);
        const docSnap = await getDoc(docRef);
        if(docSnap.exists()){
            return docSnap.data() as qrCodeAliasDoc;
        }else{
            throw new Error(`No QR code alias found for alias: ${alias}`);
        }
    }

    // duplicateCollection: async (sourceColl: string, destColl: string) => {
    //     try {
    //         // 1. Get all documents from source
    //         const querySnapshot = await getDocs(collection(db, sourceColl));
            
    //         // 2. Iterate and write to new collection
    //         const promises = querySnapshot.docs.map(async (document) => {
    //         const data = document.data() as DocumentData;
    //         // Using setDoc ensures the doc ID is preserved. 
    //         // Use addDoc if you want new IDs.
    //         const newDocRef = doc(db, destColl, document.id);
    //         return setDoc(newDocRef, data);
    //         });

    //         await Promise.all(promises);
    //         console.log(`Collection ${sourceColl} successfully copied to ${destColl}`);
    //     } catch (error) {
    //         console.error("Error duplicating collection:", error);
    //     }
    // }

}