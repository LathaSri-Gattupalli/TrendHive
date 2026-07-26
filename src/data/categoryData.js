import {
    FaMobileAlt,
    FaTshirt,
    FaBook,
    FaBasketballBall,
    FaHeadphones,
    FaCouch
} from "react-icons/fa";

import { MdOutlineKitchen } from "react-icons/md";

const categoryData = [

    {
        id:1,
        title:"Electronics",
        icon: FaHeadphones
    },

    {
        id:2,
        title:"Fashion",
        icon: FaTshirt
    },

    {
        id:3,
        title:"Mobiles",
        icon: FaMobileAlt
    },

    {
        id:4,
        title:"Home & Kitchen",
        icon: MdOutlineKitchen
    },

    {
        id:5,
        title:"Beauty",
        icon: FaCouch
    },

    {
        id:6,
        title:"Books",
        icon: FaBook
    },

    {
        id:7,
        title:"Sports",
        icon: FaBasketballBall
    }

];

export default categoryData;