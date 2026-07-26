import FilterSidebar from "../../components/product/FilterSidebar";

import ProductGrid from "../../components/product/ProductGrid";

import Pagination from "../../components/product/Pagination";
import "./Products.css";

function Products() {

    return (

        <div className="products-page">

            <FilterSidebar />

            <ProductGrid />

            <Pagination />

        </div>

    );

}

export default Products;