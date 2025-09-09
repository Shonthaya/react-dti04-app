import React from 'react'

export default function HeaderCal(props) {
  const { titleName, titlecolor, imgName } = props;

  return (
    <div>
      <h1 style={{ textAlign: 'center', color: titlecolor }}>
        {titleName}
      </h1>
      <img
        style={{ display: "block", margin: "0 auto", width: "150px" }}
        src={imgName}
        alt=""
      />
    </div>
  )
}
