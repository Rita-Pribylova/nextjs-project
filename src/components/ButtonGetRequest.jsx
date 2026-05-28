'use client';

async function getMessageFromAPI(params) {
	const res = await fetch('http://localhost:3000/api/hello');
	return res.json();
}

const ButtonGetRequest = () => {
	const clickHandler = async () => {
		const { message } = await getMessageFromAPI();
		alert(message);
	};
	return (
		<button onClick={clickHandler} className="btn btn-ghost">
			Make get request (client)
		</button>
	);
};

export default ButtonGetRequest;
