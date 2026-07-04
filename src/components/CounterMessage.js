function CounterMessage({ count }) {

    return (
        <>
            {
                count === 0
                    ? <p>Minimum limit reached</p>
                    : <p>Current Count : {count}</p>
            }
        </>
    );
}

export default CounterMessage;