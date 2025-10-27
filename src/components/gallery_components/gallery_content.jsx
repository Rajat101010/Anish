import { useState } from "react";

import img1 from "./gallery_images/1.jpg";
import img2 from "./gallery_images/2.jpg";
import img3 from "./gallery_images/3.jpg";
import img4 from "./gallery_images/4.jpg";
import img5 from "./gallery_images/5.jpg";
import img6 from "./gallery_images/6.jpg";
import img7 from "./gallery_images/7.jpg";
import img8 from "./gallery_images/8.jpg";
import img9 from "./gallery_images/9.jpg";
import img10 from "./gallery_images/10.jpg";

function GalleryContent() {
    const [activeDiv, setActiveDiv] = useState(null);

    // Add your image URLs here
    const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

    // Reverse the image order
    const reversedImages = [...images].reverse();

    const handleClick = (num) => {
        setActiveDiv(num);
    };

    const closePopup = () => {
        setActiveDiv(null);
    };

    return (
        <div className="gallery_content">
            {reversedImages.map((img, index) => (
                <div
                    key={index}
                    className={`div${index + 1}`}
                    onClick={() => handleClick(index + 1)}
                    style={{
                        backgroundImage: `url(${img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="overlay_text"></div>
                </div>
            ))}

            {activeDiv && (
                <div className="overlay" onClick={closePopup}>
                    <div className="center-box">
                        <img
                            src={reversedImages[activeDiv - 1]}
                            alt={`Image ${activeDiv}`}
                            style={{ width: "100%", borderRadius: "12px" }}
                        />
                        <i><p>Hair Styling by Anish</p></i>
                    </div>
                </div>
            )}
        </div>
    );
}

export default GalleryContent;
