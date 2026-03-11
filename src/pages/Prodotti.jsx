import { useState } from "react"
import axios from "axios";

export default function Prodotti() {
    const [products, setProducts] = useState([]);

    const fetchProducts = () => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => setProducts(res.data))
            .catch((error) => console.log(error))
    }
    return (
        <>
        </>
    )
}