const SolutionCard = ({
  cardTitle,
  cardDescription,
  cardIcon,
  cardIconBackground,
}) => {
  return (
    <div className="card_component card_item">
      <div
        className={`w-[82px] h-[82px] rounded-md flex justify-center items-center mb-4 ${cardIconBackground}`}
      >
        <img src={cardIcon} alt={cardTitle} className="w-[44px] h-[44px]" />
      </div>

      <h5 className="md:text-2xl text-xl font-bold mb-2">{cardTitle}</h5>
      <p>{cardDescription}</p>
    </div>
  );
};

export default SolutionCard;
