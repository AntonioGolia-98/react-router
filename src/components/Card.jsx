export default function Card({ product }) {
    const { id, title, price, description, category, image } = product;

    return (
        <div className="card" style="width: 18rem;">
            <img className="card-img-top" src={image} alt={title} />
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{category}</p>
                {isAlone && <p>{description}</p>}
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item">{price}</li>
            </ul>
        </div>
    )
}