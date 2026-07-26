import productData from "../../data/productData";

import ProductCard from "./ProductCard";

function FeaturedProducts() {

    return (

        <section className="featured">

            <div className="heading">

                <h2>
                    Featured Products
                </h2>

                <span>
                    View All
                </span>

            </div>

            <div className="product-grid">

                {
                    productData.map(
                        (product) => (

                            <ProductCard
                                key={product.id}
                                product={product}
                            />

                        )
                    )
                }

            </div>

        </section>

    );
}

export default FeaturedProducts;