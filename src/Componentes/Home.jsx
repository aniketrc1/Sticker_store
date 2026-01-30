import React from 'react'
import PageHeading from './PageHeading'
import ProductListings from './ProductListings';
import products from "../data/product"



function Home() {
  return (
<div className="home-container"> 
<PageHeading   title="Exploare Eazy Sticker">
  Add a touch of creativity to your space with our wide
   range of fun and unique stickers.perfact for any occasion!
</PageHeading>
<ProductListings  products={products}/>
</div>
  );
}

export default Home;
