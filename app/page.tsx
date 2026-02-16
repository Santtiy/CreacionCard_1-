export default function Home() {
	return (
		<main className="page">
			<section className="card grid grid-rows-2">
				<img
					className="card__image row-span-1"
					src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
					alt="Red Heaven landscape"
				/>

				<div className="card__content flex flex-col flex-wrap gap-4">
					<h2 className="card__title">Red Heaven</h2>

					<p className="card__description">
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Voluptatibus
						quia, nulla! Maiores et perferendis eaque, exercitationem praesentium
						nihil.
					</p>

					<div className="card__tags flex flex-wrap gap-2">
						<span className="tag tag--orange order-1">#tailwind</span>
						<span className="tag tag--pink order-2 basis-1/2">#frontendeverything</span>
					</div>
				</div>
			</section>
		</main>
	);
}

