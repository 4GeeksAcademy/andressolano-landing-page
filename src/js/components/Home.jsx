import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import Navbar from './Navbar';
import Jumbotron from './Jumbotron';
import Card from './Card';
import Footer from './Footer';

//create your first component
const Home = () => {
	return (
		<div>
			<Navbar />

			<div className="container">
				<Jumbotron />
				<div className="row row-cols-1 row-cols-md-4 g-4">
					<Card title="Card Title" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut deleniti suscipit, at aliquam laboriosam quas iste." />
					<Card title="Card Title" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut deleniti suscipit, at aliquam laboriosam quas iste." />
					<Card title="Card Title" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut deleniti suscipit, at aliquam laboriosam quas iste." />
					<Card title="Card Title" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut deleniti suscipit, at aliquam laboriosam quas iste." />
				</div>
			</div>

			<Footer />
		</div>
	);
};

export default Home;