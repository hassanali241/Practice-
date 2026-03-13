function Student({data, onDelete}){

    return(
        <table cellPadding='2' cellSpacing='2' style={{border:'2px sold purple'}}>
            <thead>
                <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>AGE</th>
                <th>COURSE</th>
                </tr>
            </thead>
            <tbody>
                {data.map((d,index) => (
                    <tr id={d.id}>
                        <td>{d.id}</td>
                        <td>{d.name}</td>
                        <td>{d.age}</td>
                        <td>{d.course}</td>

                         <td>
                            <button onClick={() => onDelete(d.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )

}
export default Student