interface InputButtonProps{
    type: 'submit' | 'button' | 'reset';
    value: string;
}
export const InputButton: React.FC<InputButtonProps> = ({ type, value }) => {
  return <input className="btn" type={type} value={value} />;
};
export default InputButton;