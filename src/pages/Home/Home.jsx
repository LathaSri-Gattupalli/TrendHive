import Hero from "../../components/home/Hero";
import Categories from "../../components/CategoryCard/Categories";
import FeaturedProducts from "../../components/ProductCard/FeaturedProducts";
import BestSellers from "../../components/home/BestSellers";
import Brands from "../../components/home/Brands";
import Newsletter from "../../components/home/Newsletter";
import Footer from "../../components/Footer/Footer";
function Home() {

    return (

        <>
            <Hero />
            <Categories />
            <FeaturedProducts />
            <BestSellers />
            <Brands />
            <Newsletter />
        </>

    );

}

export default Home;