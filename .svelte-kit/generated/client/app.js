export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21'),
	() => import('./nodes/22'),
	() => import('./nodes/23'),
	() => import('./nodes/24')
];

export const server_loads = [0,2,5];

export const dictionary = {
		"/": [9],
		"/admin": [10,[2]],
		"/admin/classes": [11,[2]],
		"/admin/students": [12,[2]],
		"/admin/teachers": [13,[2]],
		"/student": [14,[3]],
		"/student/[lectureId]": [15,[3,4]],
		"/student/[lectureId]/mark_attendance": [16,[3,4]],
		"/teacher": [17,[5]],
		"/teacher/assigned_classes": [18,[5]],
		"/teacher/assigned_classes/[id]": [19,[5,6]],
		"/teacher/assigned_classes/[id]/[lectureId]": [20,[5,6]],
		"/teacher/assigned_lectures": [21,[5,7]],
		"/teacher/assigned_lectures/[lectureId]": [22,[5,7,8]],
		"/teacher/assigned_lectures/[lectureId]/attendance_sheets": [23,[5,7,8]],
		"/teacher/assigned_lectures/[lectureId]/qr_based_attendance": [24,[5,7,8]]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),

	reroute: (() => {})
};

export { default as root } from '../root.svelte';