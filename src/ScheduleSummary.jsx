import React from 'react';

function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  
    const totalCredits = selectedCourses.reduce((currentAccumulatedTotal, course) => currentAccumulatedTotal + course.credits, 0);

    if (selectedCourses.length == 0) return (<div>No courses selected yet.</div>);

    return (
        <div>
            <ul>
                {
                    selectedCourses.map(
                        (course) => 
                        (
                            <li key={course.id}>
                                <h2>
                                    {course.code} - {course.title}
                                </h2>
                                <span>
                                    ({course.credits} Credits)
                                </span>
                                <button onClick={() => {onRemoveCourse(course.id)}}>
                                    Remove
                                </button>
                            </li>
                        )
                    )
                }
            </ul>
            <div>
                Total credits: {totalCredits}
            </div>
            {totalCredits > 16 ? <div>Warning: Credit overload (exceeds 16 credits).</div> : <span></span> /* could also use if (totalCredits > 16) && <div> ...) */}
        </div>
    );
}

export default ScheduleSummary;