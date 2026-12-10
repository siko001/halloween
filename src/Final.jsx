import React from 'react';
import styled from 'styled-components';

const Section = styled.div`
	scroll-behavior: smooth;
	scroll-snap-align: center;
`;

const Container = styled.div`
	height: 100%;
	width: 100%;
	position: relative;
	display: flex;
	flex-direction: column;
`;

const Bottom = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	text-align: center;
	gap: 1rem;
	padding: 0 1rem;
	color: #f1e7e7;
	font: 1rem/1.6 system-ui, sans-serif;
	a { color: inherit; text-underline-offset: .2em; }
	a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
	.enter { font: 2rem/1.4 Chiller, sans-serif; text-transform: uppercase; letter-spacing: 3px; color: #ff6868; }
`;
const Final = () => {
	return (
		<Section>
			<Container>
				<Bottom>
					<a className="enter" href="https://neilmallia.com/">Dare To Enter?</a>
					<div>A Halloween story by <a href="https://neilmallia.com/">Neil Mallia</a>, co-founder of <a href="https://atxdigital.mt/">ATX Digital</a>.</div>
				</Bottom>
			</Container>
		</Section>
	);
};

export default Final;
