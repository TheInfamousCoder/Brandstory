import React from "react";

const ServiceCard = ({
  service,
  serivceTitle,
  servicebackground,
  serviceDescription,
}) => {
  return (
    <div className={`service_card ${servicebackground}`}>
      <div>
        <h5>{serivceTitle}</h5>
        <p>{serviceDescription}</p>

        <ul>
          {service.cardList.map((item, idx) => (
            <li key={idx}>
              <img src={service.cardIcon} alt="check icon" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceCard;
