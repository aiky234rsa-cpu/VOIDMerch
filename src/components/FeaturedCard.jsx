import "./FeaturedCard.css";

function FeaturedCard({ image, title, price, link, tags }) {
    return (
        <div className="feat-card border-0 p-3 h-100">
            <div className="d-flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                    <p className="tag mb-0" key={index} style={{ color: tag.badge_color }}>{tag.name}</p>
                ))}
            </div>
            <a href={link} className="overflow-hidden rounded-2 d-block">
                <img src={image} alt={title} className="img-fluid w-100 feat-card-img" />
            </a>
            <a href={link}><button className="black-button w-100 mt-2">SEE PRODUCT <i className="bi bi-arrow-up-right"></i></button></a>
            <h5 className="my-2 void-black">{title}</h5>
            <p className="void-black">${price}</p>
        </div>
    )
}

export default FeaturedCard