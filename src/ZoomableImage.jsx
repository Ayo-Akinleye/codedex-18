import { useState } from "react";

function ZoomableImage(props) {
    const [isZoomed, setIsZoomed] = useState(false);

    const handleZoomIn = () => {
        setIsZoomed(true)
    }

    const handleZoomOut = () => {
        setIsZoomed(false)
    }

    return (
        <div className="image-div">
            <img
                className="picture-frame"
                src={props.imageURL}
                alt="Zoomable"
                onFocus={handleZoomIn}
                onBlur={handleZoomOut}
                tabIndex={0}
                // By default, you can't focus on images on a website. But you can hack it by setting the tabIndex prop to zero.
                style={{
                    width: isZoomed ? `${props.zoomFactor * 100}%` : "100%",
                    transition: "width 0.5s",
                    cursor: "pointer",
                }}
            /* event code here 💖*/
            />
        </div>
    );
}
export default ZoomableImage