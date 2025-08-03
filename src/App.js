// дукларативный
import logo from './logo.svg';
import './App.css';
import { createElement } from 'react';

// императивный
export const App = () => {
	const year = new Date().getFullYear();
	return (
		// декларативный
		createElement(
			'div',
			{ className: 'App' },
			createElement(
				'header',
				{ className: 'App-header' },
				createElement('img', { src: logo, className: 'App-logo', alt: 'logo' }),
				createElement(
					'p',
					null,
					'Edit',
					createElement('code', null, 'src/App.js'),
					'and save to reload YAS.',
				),
				createElement(
					'a',
					{
						className: 'App-link',
						href: 'https://reactjs.org',
						target: '_blank',
						rel: 'noopener noreferrer',
					},
					'Learn React',
				),
				createElement('div', null, year),
			),
		)
	);
};
