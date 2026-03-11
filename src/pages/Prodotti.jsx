import { useEffect, useState } from "react"
import axios from "axios";
import Card from "../components/Card";

export default function Prodotti() {
    const [products, setProducts] = useState([]);

    const fetchProducts = () => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => setProducts(res.data))
            .catch((error) => console.log(error))
    }

    useEffect(fetchProducts, []);

    return (
        <div className="container">
            <h1 className="text-center">Prodotti</h1>
            <div>
                {products.map((product) => {
                    return (
                        <Card
                            product={product}
                        />
                    )
                })}
            </div>
        </div>
    )
}