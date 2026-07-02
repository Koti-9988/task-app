import React from "react";
import { useState, useEffect } from "react";
import axios from "react-dom";
import Table from "./Table";
import Loader from "./loader";
import Button from "./button";
// import { CSVLink } from "react-csv";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
// } from "recharts";

function Api() {

  const [data, setData] = useState([]);

  const [loadering, setLoadering] = useState(false);

  const [search,setSearch] = useState("");

  const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 6;

  // Calculate indexes
  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;


  // const apiUrl="https://jsonplaceholder.typicode.com/users";

  // const apiUrl="https://dummy.restapiexample.com/api/v1/employees";

  const apiUrl = "https://fakestoreapi.com/products";


  useEffect(() => {

    ApiCall();

  }, [])

  const ApiCall = () => {

    // setLoadering(true);

    fetch(apiUrl)
      .then(res => res.json())
      .then(data => setData(data))

    // console.log(data);

    setLoading(false);

  }


  const downloadCSV = () => {

    // CSV Header
    const headers = [
      "ID",
      "category",
      "price",
      "image"
    ];


    // Convert data rows
    const rows = data.map(data => [
      data.id,
      data.category,
      data.price,
      data.image

    ]);


    // Combine header + rows
    const csvData = [
      headers,
      ...rows
    ];


    // Convert array into CSV string
    const csvString = csvData
      .map(row => row.join(","))
      .join("\n");


    // Create file
    const blob = new Blob(
      [csvString],
      { type: "text/csv" }
    );


    // Download link
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "products.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);

  };

  const  deleteItem=(id)=>{

    const deleteReponse=data.filter(item => item.id !== id)
    setData(deleteReponse);

  }

  const FilteredItem = data.filter(dataItem => 
    dataItem.category.toLowerCase().includes(search.toLowerCase())
  );

  const currentItems = FilteredItem.slice(firstIndex, lastIndex);

  // Total pages
  const totalPages = Math.ceil(data.length / rowsPerPage);

  if (loading) return <h2>Loading...</h2>;

  return (
    <>
      <div className="api-data">


        <Button onClick={downloadCSV} > Export CSV </Button>

        {/* <button onClick={downloadCSV}>
        Export CSV
      </button> */}

       <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

        <table border={1} style={{
          width: "100%",
          borderCollapse: "collapse"
        }}>
          <thead>
            <tr>
              <th>category</th>
              <th>price</th>
              <th>image</th>
               <th>Action</th>
            </tr>

          </thead>

          <tbody>
            {currentItems.map(item => (
              <tr>
                <td>{item.category}</td>
                <td>{item.price}</td>
                <td>
                  <img
                    src={item.image}
                    alt={item.title}
                    width="150"
                  />    </td>
                  <td>
                    <button onClick={() => deleteItem(item.id)}>Delete</button>
                  </td>
              </tr>

            ))}

          </tbody>



        </table>

 <button
        disabled={currentItems === 1}
        onClick={() => setCurrentPage(currentItems - 1)}
      >
        Previous
      </button>
<span> Page {currentPage} of {totalPages} </span>
        <button
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>

        {/* { loadering ? <Loader /> : <Table data={data} /> } */}


        <div className="chart-container">

   <ResponsiveContainer width="100%" height={400}>

      <BarChart  data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="price" fill="#8884d8" />
          </BarChart>

   </ResponsiveContainer>
         

  

         
          {/*             
              <LineChart width={600} height={300} data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line
    type="monotone"
    dataKey="zip"
    stroke="blue"
  />
</LineChart> */}

        </div>


      </div>

    </>
  )
}
export default Api;