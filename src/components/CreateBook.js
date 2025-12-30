import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";
import { useState } from "react";


function CreateBook(){
    let [Title,setTitle]=useState('');
    let [Author,setAuthor]=useState('');
    let [Published_year,setPublished_year]=useState('');
    let [Genre,setGenre]=useState('');

    let navigate = useNavigate();

    let AddBook=()=>{
        if (!Title || !Author || !Published_year || !Genre) {
            alert("All fields are required");
            return;
        }

          const year = Number(Published_year);

            if (isNaN(year)) {
                alert("Published year must be a number");
                return;
            }

            const currentYear = new Date().getFullYear();
            if (year > currentYear) {
                alert("Published year cannot be in the future");
                return;
            }

        axios.post('https://worksheet-library.mashupstack.com/books',{
            title : Title,
            author : Author,
            published_year : Number(Published_year),
            genre : Genre,
        }).then(response=>{
            alert(response.data.message);
            navigate('/');
        })
    }
    
    return(
        <>
            <Navbar/>
            <div className="Container">
                <h1>Add Book Details</h1>
                <div >
                    <label>Title</label>
                    <input type="text" className="form-control"  placeholder="Enter Title" onChange={(event)=>{setTitle(event.target.value)}}/><br/>
                    <label>Author</label>
                    <input type="text" className="form-control"  placeholder="Enter the Author" onChange={(event)=>{setAuthor(event.target.value)}}/><br/>
                    <label>Published_year</label>
                    <input type="number" className="form-control"  placeholder="Enter Published year" onChange={(event)=>{setPublished_year(event.target.value)}}/><br/>
                    <label>Genre</label>
                    <input type="text" className="form-control"  placeholder="Enter Genere" onChange={(event)=>{setGenre(event.target.value)}}/><br/>
                    <div className="form-group">
                        <button className="btn btn-primary float-right" onClick={AddBook}>Submit</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CreateBook;