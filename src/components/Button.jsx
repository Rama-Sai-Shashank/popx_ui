export default function Button({ text, onClick, variant = "primary" }) {
  return (
    <button className={variant} onClick={onClick}>
      {text}
    </button>
  );
}
