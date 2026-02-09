
// const Course = (props) => {
//     const { course } = props
//     return (
//         <div>
//             <h1>{course.name}</h1>
//             <ul>
//                 {course.parts.map(part => (
//                     <li key={part.id}>{part.name} {part.exercises}</li>
//                 ))}
//             </ul>
//         </div>
//     )
// }


const Course = (props) => { 
    console.log("Course is rendering")
    const { course } = props
    return (
        <div>
            {course.map(part => (
                <div key={part.id}>
                <h2>{part.name}</h2>
                    <ul key={part.id}>
                        {part.parts.map(piece => (
                        <li key={piece.id}>{piece.name} {piece.exercises}</li> )
                            )}
                        <li><strong>Total of {part.parts.reduce((sum, piece) => sum + piece.exercises, 0)} exercises</strong></li>
                    </ul> 
                </div>
                ))}
        </div>
    )
}

export default Course;