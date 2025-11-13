import React, { useState } from "react";

function Image({ src, alt }) {
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(200);

  const addImage = () => setVisible(true);
  const removeImage = () => setVisible(false);
  const zoomIn = () => setWidth(width * 1.2);
  const zoomOut = () => setWidth(width / 1.2);

  return (
    <div>
      <div className="buttonsv4">
        <button onClick={addImage}>Додати</button>
        <button onClick={zoomIn}>Збільшити</button>
        <button onClick={zoomOut}>Зменшити</button>
        <button onClick={removeImage}>Видалити</button>
      </div>
      {visible && (
        <img
          src={src}
          alt={alt}
          style={{
            width: width,
            maxWidth: "50%",
            height: "auto",
            display: "block",
            marginTop: "10px",
          }}
        />
      )}
    </div>
  );
}

export default Image;
