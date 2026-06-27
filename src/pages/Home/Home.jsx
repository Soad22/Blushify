import React from 'react';
import Hero from '../../components/Hero/Hero';
import Product from './Product.jsx';
import Banner from './Banner.jsx';
import Service from './Service.jsx';
import Brand from './Brand.jsx';
import FavouriteBeauty from './FavouriteBeauty.jsx';
import Discover from './Discover.jsx';
import Social from './Social.jsx';
import ProductData from "../../../Product.json";
const Home = () => {
    return (
        <div>
            <Hero />
            <Product />
            <Banner />                      
            <Service /> 
            <Brand />
            <FavouriteBeauty />
            <Discover />
            <Social />
        </div>
    );
}

export default Home;
