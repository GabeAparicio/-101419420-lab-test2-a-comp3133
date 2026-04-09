import { Routes } from '@angular/router';
import { Missiondetails } from './missiondetails/missiondetails';
import { Missionlist } from './missionlist/missionlist';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'missions',
	},
	{
		path: 'missions',
		component: Missionlist,
	},
	{
		path: 'missions/:flightNumber',
		component: Missiondetails,
	},
	{
		path: '**',
		redirectTo: 'missions',
	},
];
