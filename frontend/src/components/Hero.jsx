import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            <h1>🍕 Delicious Food Delivered Fast</h1>

            <p>
                Fresh, hot and tasty meals delivered to your doorstep.
            </p>

            <div className="search-container">

                <input
                    type="text"
                    placeholder="Search your favourite food..."
                />

                <button>
                    Order Now
                </button>

            </div>

        </section>
    );
}

export default Hero;