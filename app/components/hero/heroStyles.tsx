import styled from 'styled-components'

export const Hero = styled("div") <{
	// $image?: string;
}>`
	/************************************** Generl Styles *****************************************/
	/*********************************************************************************************/
	display: flex;
	width: 100%;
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

			img {
				width: 100%;
				height: auto;
				max-width: 100%;
				object-fit: contain;
			}
		}
	}
	/************************************** Model B **********************************************/
	/*********************************************************************************************/
	#model-B {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		gap: 2rem;
		padding: 2rem;
		height: auto;

		@media (max-width: 768px) {
			flex-direction: column;
			gap: 1rem;
		}

		.content-wrapper {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: center;
			padding: 1rem;

			.title {
				font-size: 2rem;
				font-weight: bold;
				margin-bottom: 1rem;
			}
		}

		.image-wrapper {
			flex: 1;
			display: flex;
			justify-content: center;
			align-items: center;

			img {
				width: 100%;
				height: auto;
				max-width: 100%;
				object-fit: contain;
			}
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
		background-color: #f5f5f5;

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

			.title {
				font-size: 2.5rem;
				font-weight: bold;
				margin-bottom: 1.5rem;
				color: #333;
			}

			.description {
				font-size: 1.2rem;
				line-height: 1.6;
				color: #666;
				margin-bottom: 2rem;
			}
		}

		.image-wrapper {
			flex: 1;
			display: flex;
			justify-content: center;
			align-items: center;
			position: relative;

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
				background: linear-gradient(45deg, #f5f5f5, #e0e0e0);
				z-index: -1;
				border-radius: 12px;
			}
		}
	}
	
	
`;

export default Hero