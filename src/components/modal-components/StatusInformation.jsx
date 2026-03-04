import ModalButtons from "../ModalButtons";

const StatusInformation = ({actions= [], divClass= '', title='', children }) => {
  return (
    <>
      <h2>{title}</h2>
      {children}
      <ModalButtons
        actions={actions}
        divClass={divClass}
      />
    </>
  );
};

export default StatusInformation;
