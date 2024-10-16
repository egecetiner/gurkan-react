// React
import React from 'react';

// Packages
import { Container, Grid } from 'semantic-ui-react';

// Project Imports
import { backgroundFamily } from 'assets';
import { CustomerReview } from 'components';

// Local Styling
import style from './happyClients.module.scss';

export default function HappyClients() {


	return (
		<section className={style.SectionWrapper} style={{ backgroundImage: `url(${backgroundFamily})` }}>
			<div className={style.Overlay} />
			<Container className={style.Inner}>
				<Grid stretched className={style.Grid}>
					<Grid.Row stretched>
						<Grid.Column mobile={13} tablet={11} computer={10}>
							<div className={style.Title}>
								<h1>Mutlu</h1>
								<h1>Müşteriler</h1>
							</div>
							<div className={style.ReviewsWrapper}>
								<CustomerReview />
							</div>
						</Grid.Column>
					</Grid.Row>
				</Grid>
			</Container>
		</section>
	);
}
