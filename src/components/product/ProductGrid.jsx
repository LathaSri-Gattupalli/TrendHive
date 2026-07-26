import productData from "../../data/productData";

import ProductCard from "../ProductCard/ProductCard";

function ProductGrid() {

    return (

        <div>

            <div className="top-bar">

                <input
                    placeholder=
                    "Search Products..."
                />

                <select>

                    <option>
                        Sort By
                    </option>

                    <option>
                        Price Low to High
                    </option>

                    <option>
                        Price High to Low
                    </option>

                    <option>
                        Rating
                    </option>

                </select>

            </div>

            <div className="grid">

                {
                    productData.map(
                        (product)=>(
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        )
                    )
                }

            </div>

        </div>

    );

}

export default ProductGrid;