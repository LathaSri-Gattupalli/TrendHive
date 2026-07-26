import "./Categories.css";

function CategoryCard({ title, Icon }) {

    return (

        <div className="category-card">

            <div className="icon-container">
                <Icon />
            </div>

            <h3>{title}</h3>

        </div>

    );
}

export default CategoryCard;