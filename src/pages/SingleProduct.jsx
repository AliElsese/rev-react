import { useParams } from "react-router-dom"

export default function SingleProduct() {
    let { productNumber } = useParams();

    return (
        <div>SingleProduct {productNumber}</div>
    )
}
