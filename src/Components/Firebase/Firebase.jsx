import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import { collection, getFirestore, getDocs } from "firebase/firestore";
import {getStorage} from 'firebase/storage'
import { toast } from 'react-toastify';

const firebaseConfig = {
  apiKey: "AIzaSyDQsUSa2dfrEE27-zY41J1VI8vIx792Klc",
  authDomain: "olx-clone-cdea4.firebaseapp.com",
  projectId: "olx-clone-cdea4",
  storageBucket: "olx-clone-cdea4.firebasestorage.app",
  messagingSenderId: "651804620818",
  appId: "1:651804620818:web:78a46dc8f9a1b4dfec00cb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider();
const storage = getStorage();
const firestore = getFirestore();

const fetchFromFireStore = async () => {
    try {
        const productsCollection = collection(firestore, 'Products')
        const productSnapshot = await getDocs(productsCollection)
        const productList = productSnapshot.docs.map(doc =>({
            id:doc.id,
            ...doc.data()
        }))
        console.log('Fetched products from Firestore',productList);
        return productList
    } catch (error) {
        console.log("Error fetching procducts from FireStore: ", error)
        return []
    }
}

export {auth, provider, storage, firestore, fetchFromFireStore }