import styled from 'styled-components'

export const BackgroundMedia = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: -1;
	overflow: hidden;

	.background-image {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-size: cover;
		background-position: center;
	}

	.background-video {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		min-width: 100%;
		min-height: 100%;
		width: auto;
		height: auto;
		object-fit: cover;
	}

	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.4);
	}
`

export const Hero = styled("div") <{
	// $image?: string;
}>`
	/************************************** Generl Styles *****************************************/
	/*********************************************************************************************/
	display: flex;
	width: 100%;

	/************************************** Animations *******************************************/
	/*********************************************************************************************/
	@keyframes slideInLeft {
		from {
			opacity: 0;
			transform: translateX(-100px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes slideInRight {
		from {
			opacity: 0;
			transform: translateX(100px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	/************************************** Model A **********************************************/
	/*********************************************************************************************/
	#model-A {
		height: auto;
		position: relative;
		overflow: hidden;

		.wrapper-text {
			position: relative;
			width: 100%;
			height: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;

			.title {
				font-size: 2rem;
				font-weight: bold;
				margin-bottom: 1rem;
				text-align: center;
			}
		}
		.media-wrapper{
		justify-content: center;
		align-items: center;
		display: flex;
		position: relative;
		overflow: hidden;
		width: 100%;
		height: 100%;
		opacity: 0;
		transform: translateX(100px);
		animation: slideInRight 1s ease forwards;	
		}
	}

	/************************************** Model B **********************************************/
	/*********************************************************************************************/
	#model-B {
		position: relative;
		height: 673px;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;

		.content-wrapper {
			position: relative;
			z-index: 1;
			text-align: center;
			color: white;
			padding: 2rem;
			max-width: 800px;
			margin: 0 auto;

			.cta-button {
				display: inline-block;
				padding: 1rem 2rem;
				border-radius: 75px;
				background: rgba(255, 255, 255, 0.10);
				backdrop-filter: blur(15px);
				color: white;
				text-decoration: none;
				font-family: var(--font-sandals-slab);
				font-size: 16px;
				

				&:hover {
					background: rgba(255, 255, 255, 0.15);
				}
			}
		}

		@media (max-width: 1200px) {
			height: 500px;
		}

		@media (max-width: 768px) {
			height: 400px;
		}

		@media (max-width: 480px) {
			height: 300px;
		}
	}

	/************************************** Model C **********************************************/
	/*********************************************************************************************/
	#model-C {
		display: flex;
		flex-direction: row-reverse;
		align-items: center;
		justify-content: center;
		gap: 2rem;
		padding: 2rem;
		height: auto;


		@media (max-width: 768px) {
			flex-direction: column-reverse;
			gap: 1rem;
		}

		.content-wrapper {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: center;
			padding: 1rem;
			opacity: 0;
			transform: translateX(100px);
			animation: slideInRight 1s ease forwards;
		}

		.image-wrapper {
			flex: 1;
			display: flex;
			justify-content: center;
			align-items: center;
			position: relative;
			opacity: 0;
			transform: translateX(-100px);
			animation: slideInLeft 1s ease forwards;

			img {
				width: 100%;
				height: auto;
				max-width: 100%;
				object-fit: cover;
				border-radius: 8px;
				box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
			}

			&::before {
				content: '';
				position: absolute;
				top: -10px;
				left: -10px;
				right: -10px;
				bottom: -10px;
				box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
				z-index: -1;
				border-radius: 12px;
			}
		}
	}
	
	
`;

export default Hero
