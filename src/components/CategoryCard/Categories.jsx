import categoryData from "../../data/categoryData";

import CategoryCard from "./CategoryCard";

import "./Categories.css";

function Categories() {

    return (

        <section className="categories">

            <div className="heading">

                <h2>Top Categories</h2>

                <span>View All</span>

            </div>

            <div className="category-grid">

                {
                    categoryData.map((item) => (

                        <CategoryCard
                            key={item.id}
                            title={item.title}
                            Icon={item.icon}
                        />

                    ))
                }

            </div>

        </section>

    );
}

export default Categories;