const ModalButtons = ({ actions = [], divClass = "" }) => {
  return (
    <div className={divClass}>
      {actions.map(({ variant = "", onClick = () => {}, text = "", type = "", status }) => {
        return (
          <button className={variant} onClick={onClick} key={text} type={type} disabled={status}>
            {text}
          </button>
        );
      })}
    </div>
  );
};

export default ModalButtons;
