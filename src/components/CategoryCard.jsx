import "./CategoryCard.css";

function CategoryCard({ image, title, minidesc, link }) {
    return (
        <div>
            <div className="cat-card border-0 p-3 h-100">
                <a href={link} className="overflow-hidden rounded-2 d-block">
                    <img src={image} alt={title} className="img-fluid w-100 cat-card-img" />
                </a>
                <h5 className="cat-card-title my-2 void-lime">{title}</h5>
                <p className="card-text text-secondary small mb-0 void-grey truncate">
                    {minidesc}
                </p>
            </div>
        </div>
    );
}

export default CategoryCard