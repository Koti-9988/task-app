import React from "react";

function Table({ data }) {

    return (

        <div className="container">
        <table className="table table-bordered" border="1">
            <thead>
                <tr>
                    <th>Name </th>
                    <th>Email </th>
                </tr>
            </thead>

            <tbody>
                {data.map(item => (
                    <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                    </tr>
                ))}
            </tbody>


        </table>
        </div>
    )

}
export default Table;