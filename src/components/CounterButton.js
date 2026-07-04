function CounterButton({ text, onClick }) {

    return (
        <button onClick={onClick}>
            {text}
        </button>
    );
}

export default CounterButton;