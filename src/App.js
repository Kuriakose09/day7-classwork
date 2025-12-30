
import { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import axios from 'axios';
import { Link } from "react-router-dom";

function App() {
  let [Books,setBooks]=useState([]);
  let FetchBooks = () =>{
    axios.get('https://worksheet-library.mashupstack.com/books').then(response=>{
      setBooks(response.data);
    })
  }
  useEffect(()=>{
    FetchBooks();
  },[])
  return (
   <>
    <Navbar/>
    <div className='container'>
      <br/>
      <br/>
      <h1>
        List of all Books
      </h1>
      <br/>
      <br/>
      <table className='table table-striped table-bordered'>
        <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Published Year</th>
          <th>Genre</th>
          <th>Operations</th>
        </tr>
        </thead>
        <tbody>
          {Books.map((books)=>{
            return(<tr key={books.id}>
              <td>{books.title}</td>
              <td>{books.author}</td>
              <td>{books.published_year}</td>
              <td>{books.genre}</td>
              <td>
                <Link to={"/blog/books/"+books.id+"/edit"} className='btn btn-primary link-light'>Edit</Link> <button className='btn btn-danger' onClick={()=>{
                  return(axios.delete('https://worksheet-library.mashupstack.com/books/'+books.id).then((response)=>{
                    alert(response.data.message);
                    FetchBooks();
                  }));
                }}>Delete</button>
              </td>
            </tr>);
          })}
          <tr>
            <td colspan="5" rowSpan="3"><Link to={'/blog/books/create'} className='btn btn-success col-12'>Add New Book Details</Link></td>
          </tr>
        </tbody>
      </table>
    </div>
   </>
  );
}

export default App;


