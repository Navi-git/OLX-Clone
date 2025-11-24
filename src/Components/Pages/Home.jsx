import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import Login from '../Modal/Login';
import Sell from '../Modal/Sell';
import Card from '../Card/Card';
import { fetchFromFireStore } from '../Firebase/Firebase';
import { ItemsContext } from '../Context/Item';
import { useTheme } from '../Context/Theme';

const Home = () => {
    const {toggle} = useTheme();

    const [openModal, setModal] = useState(false);
    const [openModalSell, setModalSell] = useState(false);

    const toggleModal = ()=>{
        setModal(!openModal)
    }

    const toggleModalSell = () =>{setModalSell(!openModalSell)}
    
    const itemsCtx = ItemsContext(); // refers to context values;
    
    useEffect(()=>{
        const getItems = async ()=>{
            const datas = await fetchFromFireStore();
            itemsCtx ?.setItems(datas); // Fetch and set items in context
        }

        getItems();
    },[])


    useEffect(()=>{
        console.log('Updated Items:',itemsCtx.items);
    },[itemsCtx.items]);

    return (
        <div style={ toggle ? {backgroundColor:'#000'}: {backgroundColor:'#fff'} }>
            <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
            <Login toggleModal = {toggleModal} status={openModal} />
            <Sell setItems={(itemsCtx).setItems} toggleModalSell={toggleModalSell} status={openModalSell} />
            <Card items={(itemsCtx).items || []} />
        </div>
    );
}

export default Home;
