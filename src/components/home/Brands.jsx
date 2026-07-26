import brands
from "../../data/brands";

import "./Brands.css";

function Brands() {

    return (

        <section className="brands">

            <h2>
                Top Brands
            </h2>

            <div className="brand-grid">

                {
                    brands.map(
                        (brand,index)=>(
                            <div
                                key={index}
                                className="brand-card"
                            >
                                {brand}
                            </div>
                        )
                    )
                }

            </div>

        </section>

    );
}

export default Brands;