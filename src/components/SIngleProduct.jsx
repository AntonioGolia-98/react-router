import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Card from "./Card";



export default function SingleProduct() {
    const { id } = useParams();
    const [product, setProduct] = useState();

    const fetchProduct = () => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch((error) => console.log(error))
    }

    useEffect(fetchProduct, []);

    return (
        <div className="container" >
            {product ? (
                <>
                    <Card
                        product={product}
                    />
                </>
            ) :
                (
                    <p>Loading...</p>
                )}

        </div>
    )
}