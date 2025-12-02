document.addEventListener('DOMContentLoaded', () => {
	const coursesFilter = new CoursesFilter()
	const coursesSearch = new CoursesSearch(coursesFilter)
	coursesFilter.renderFilteredCourses()
})
