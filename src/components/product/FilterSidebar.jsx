function FilterSidebar() {

    return (

        <aside className="sidebar">

            <h2>
                Filters
            </h2>

            <div>

                <h3>Categories</h3>

                <label>
                    <input type="checkbox"/>
                    Electronics
                </label>

                <label>
                    <input type="checkbox"/>
                    Fashion
                </label>

                <label>
                    <input type="checkbox"/>
                    Mobiles
                </label>

            </div>

            <div>

                <h3>Brands</h3>

                <label>
                    <input type="checkbox"/>
                    Apple
                </label>

                <label>
                    <input type="checkbox"/>
                    Samsung
                </label>

                <label>
                    <input type="checkbox"/>
                    Sony
                </label>

            </div>

            <div>

                <h3>Price</h3>

                <input
                    type="range"
                    min="0"
                    max="1000"
                />

            </div>

        </aside>

    );

}

export default FilterSidebar;