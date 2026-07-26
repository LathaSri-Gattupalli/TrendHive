import bestSellerData
from "../../data/bestSellerData";

import ProductCard from "../ProductCard/ProductCard";

function BestSellers() {

    return (

        <section className="featured">

            <div className="heading">

                <h2>
                    Best Sellers
                </h2>

                <span>
                    View All
                </span>

            </div>

            <div className="product-grid">

                {
                    bestSellerData.map(
                        (product)=>(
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

export default BestSellers;