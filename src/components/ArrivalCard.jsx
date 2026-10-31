import "./ArrivalCard.css";

function ArrivalCard({image, title, price, link}) {
    return(
        <div className="border-0 p-3 h-100">
            <a href={link} className="overflow-hidden rounded-2 d-block">
                <img src={image} alt={title} className="img-fluid w-100 arr-card-img" />
            </a>
            <h5 className="void-white mt-2">{title}</h5>
            <p className="void-grey">${price}</p>
            <a href={link} className="nml-link-lime">NEW RELEASE <i className="bi bi-arrow-up-right"></i></a>
        </div>
    );
}

export default ArrivalCard